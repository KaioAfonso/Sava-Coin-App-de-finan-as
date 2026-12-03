import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';

let dbPromise;

async function obterBanco() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('db_financas.db');
  }
  return dbPromise;
}

async function gerarSalt() {
  const bytes = await Crypto.getRandomBytesAsync(16);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function gerarHash(senha, salt) {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `${salt}:${senha}`
  );
}

export async function iniciarBanco() {
  const db = await obterBanco();

  await db.execAsync(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS tb_usuarios (
      cd_usuario INTEGER PRIMARY KEY AUTOINCREMENT,
      nm_usuario TEXT NOT NULL,
      ds_email TEXT NOT NULL COLLATE NOCASE UNIQUE,
      ds_senha TEXT NOT NULL,
      ds_salt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS tb_contas (
      cd_conta INTEGER PRIMARY KEY AUTOINCREMENT,
      id_usuario INTEGER NOT NULL UNIQUE,
      qt_saldo NUMERIC NOT NULL DEFAULT 0.00,
      vl_moeda TEXT DEFAULT 'BRL',
      CONSTRAINT fk_conta_usuario
        FOREIGN KEY (id_usuario) REFERENCES tb_usuarios(cd_usuario)
        ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS tb_transacoes (
      cd_transacao INTEGER PRIMARY KEY AUTOINCREMENT,
      id_conta INTEGER NOT NULL,
      ds_tipo TEXT NOT NULL
        CHECK (ds_tipo IN ('recebimento', 'gasto', 'investimento')),
      nm_envolvido TEXT,
      ds_descricao TEXT,
      vl_transacao NUMERIC NOT NULL CHECK (vl_transacao > 0),
      dt_transacao TEXT DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_transacao_conta
        FOREIGN KEY (id_conta) REFERENCES tb_contas(cd_conta)
        ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS tb_investimentos (
      cd_investimento INTEGER PRIMARY KEY AUTOINCREMENT,
      id_conta INTEGER NOT NULL,
      nm_ativo TEXT NOT NULL,
      vl_investido NUMERIC NOT NULL CHECK (vl_investido > 0),
      dt_investimento TEXT DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_investimento_conta
        FOREIGN KEY (id_conta) REFERENCES tb_contas(cd_conta)
        ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS tb_log_transacoes (
      id_log INTEGER PRIMARY KEY AUTOINCREMENT,
      id_conta INTEGER,
      ds_acao TEXT,
      vl_transacao NUMERIC,
      dt_modificacao TEXT DEFAULT CURRENT_TIMESTAMP
    );

    DROP TRIGGER IF EXISTS trg_atualiza_saldo_insert;
    CREATE TRIGGER trg_atualiza_saldo_insert
    AFTER INSERT ON tb_transacoes
    FOR EACH ROW
    BEGIN
      UPDATE tb_contas
      SET qt_saldo = qt_saldo +
        CASE
          WHEN NEW.ds_tipo = 'recebimento' THEN NEW.vl_transacao
          ELSE -NEW.vl_transacao
        END
      WHERE cd_conta = NEW.id_conta;

      INSERT INTO tb_log_transacoes
        (id_conta, ds_acao, vl_transacao)
      VALUES
        (NEW.id_conta, 'NOVA TRANSACAO', NEW.vl_transacao);
    END;

    DROP TRIGGER IF EXISTS trg_devolve_saldo_delete;
    CREATE TRIGGER trg_devolve_saldo_delete
    AFTER DELETE ON tb_transacoes
    FOR EACH ROW
    BEGIN
      UPDATE tb_contas
      SET qt_saldo = qt_saldo +
        CASE
          WHEN OLD.ds_tipo = 'recebimento' THEN -OLD.vl_transacao
          ELSE OLD.vl_transacao
        END
      WHERE cd_conta = OLD.id_conta;

      INSERT INTO tb_log_transacoes
        (id_conta, ds_acao, vl_transacao)
      VALUES
        (OLD.id_conta, 'TRANSACAO EXCLUIDA', OLD.vl_transacao);
    END;
  `);

  return db;
}

export async function cadastrarUsuario({ nome, email, senha }) {
  const db = await iniciarBanco();
  const nomeLimpo = nome.trim();
  const emailLimpo = email.trim().toLowerCase();

  if (!nomeLimpo || !emailLimpo || !senha) {
    throw new Error('Preencha todos os campos.');
  }

  const salt = await gerarSalt();
  const senhaHash = await gerarHash(senha, salt);

  try {
    await db.withTransactionAsync(async () => {
      const resultado = await db.runAsync(
        `INSERT INTO tb_usuarios
          (nm_usuario, ds_email, ds_senha, ds_salt)
         VALUES (?, ?, ?, ?)`,
        [nomeLimpo, emailLimpo, senhaHash, salt]
      );

      await db.runAsync(
        `INSERT INTO tb_contas (id_usuario, qt_saldo, vl_moeda)
         VALUES (?, 0.00, 'BRL')`,
        [resultado.lastInsertRowId]
      );
    });

    return autenticarUsuario(emailLimpo, senha);
  } catch (error) {
    if (String(error.message).toLowerCase().includes('unique')) {
      throw new Error('Este e-mail já está cadastrado.');
    }
    throw error;
  }
}

export async function autenticarUsuario(email, senha) {
  const db = await iniciarBanco();
  const emailLimpo = email.trim().toLowerCase();

  const usuario = await db.getFirstAsync(
    `SELECT cd_usuario, nm_usuario, ds_email, ds_senha, ds_salt
     FROM tb_usuarios
     WHERE ds_email = ?`,
    [emailLimpo]
  );

  if (!usuario) {
    throw new Error('E-mail ou senha incorretos.');
  }

  const hash = await gerarHash(senha, usuario.ds_salt);
  if (hash !== usuario.ds_senha) {
    throw new Error('E-mail ou senha incorretos.');
  }

  return {
    id: usuario.cd_usuario,
    nome: usuario.nm_usuario,
    email: usuario.ds_email,
  };
}

export async function buscarContaUsuario(idUsuario) {
  const db = await iniciarBanco();
  return db.getFirstAsync(
    `SELECT c.cd_conta, c.id_usuario, c.qt_saldo, c.vl_moeda
     FROM tb_contas c
     WHERE c.id_usuario = ?`,
    [idUsuario]
  );
}

export async function listarTransacoes(idConta, limite = 50) {
  const db = await iniciarBanco();
  return db.getAllAsync(
    `SELECT cd_transacao, id_conta, ds_tipo, nm_envolvido,
            ds_descricao, vl_transacao, dt_transacao
     FROM tb_transacoes
     WHERE id_conta = ?
     ORDER BY datetime(dt_transacao) DESC, cd_transacao DESC
     LIMIT ?`,
    [idConta, limite]
  );
}

export async function adicionarTransacao({
  idConta,
  tipo,
  envolvido = '',
  descricao = '',
  valor,
}) {
  const db = await iniciarBanco();
  const valorNumerico = Number(valor);

  if (!['recebimento', 'gasto', 'investimento'].includes(tipo)) {
    throw new Error('Tipo de transação inválido.');
  }
  if (!Number.isFinite(valorNumerico) || valorNumerico <= 0) {
    throw new Error('Informe um valor maior que zero.');
  }

  const conta = await db.getFirstAsync(
    'SELECT cd_conta FROM tb_contas WHERE cd_conta = ?',
    [idConta]
  );
  if (!conta) throw new Error('Conta não encontrada.');

  await db.runAsync(
    `INSERT INTO tb_transacoes
      (id_conta, ds_tipo, nm_envolvido, ds_descricao, vl_transacao)
     VALUES (?, ?, ?, ?, ?)`,
    [idConta, tipo, envolvido, descricao, valorNumerico]
  );
}

export async function excluirTransacao(idTransacao) {
  const db = await iniciarBanco();
  await db.runAsync(
    'DELETE FROM tb_transacoes WHERE cd_transacao = ?',
    [idTransacao]
  );
}

export async function listarInvestimentos(idConta) {
  const db = await iniciarBanco();
  return db.getAllAsync(
    `SELECT cd_investimento, id_conta, nm_ativo,
            vl_investido, dt_investimento
     FROM tb_investimentos
     WHERE id_conta = ?
     ORDER BY datetime(dt_investimento) DESC`,
    [idConta]
  );
}

export async function adicionarInvestimento({ idConta, ativo, valor }) {
  const db = await iniciarBanco();
  const valorNumerico = Number(valor);

  if (!ativo.trim() || !Number.isFinite(valorNumerico) || valorNumerico <= 0) {
    throw new Error('Informe o ativo e um valor maior que zero.');
  }

  await db.runAsync(
    `INSERT INTO tb_investimentos (id_conta, nm_ativo, vl_investido)
     VALUES (?, ?, ?)`,
    [idConta, ativo.trim(), valorNumerico]
  );
}

export async function listarLogs(idConta) {
  const db = await iniciarBanco();
  return db.getAllAsync(
    `SELECT id_log, id_conta, ds_acao, vl_transacao, dt_modificacao
     FROM tb_log_transacoes
     WHERE id_conta = ?
     ORDER BY datetime(dt_modificacao) DESC`,
    [idConta]
  );
}