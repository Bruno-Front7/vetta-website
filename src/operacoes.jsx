import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';

function OperacoesPage() {
  const API_BASE = 'http://localhost:3001/api/accounts';
  const [accounts, setAccounts] = useState([]);
  const [view, setView] = useState('login');
  const [currentAccount, setCurrentAccount] = useState(null);
  const [loginForm, setLoginForm] = useState({ id: '', email: '' });
  const [createForm, setCreateForm] = useState({ name: '', email: '' });
  const [formData, setFormData] = useState({ amount: '' });
  const [operationMessage, setOperationMessage] = useState('');
  const [lastCommand, setLastCommand] = useState('');
  const [loginMessage, setLoginMessage] = useState('');

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await fetch(API_BASE);
        const data = await response.json();
        setAccounts(data);
      } catch (error) {
        setLoginMessage('Não foi possível carregar as contas. Verifique se o backend está rodando.');
      }
    };
    fetchAccounts();
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('vettaCurrentAccount');
    if (stored) {
      const parsed = JSON.parse(stored);
      setCurrentAccount(parsed);
      setView('dashboard');
    }
  }, []);

  useEffect(() => {
    if (currentAccount) {
      localStorage.setItem('vettaCurrentAccount', JSON.stringify(currentAccount));
    } else {
      localStorage.removeItem('vettaCurrentAccount');
    }
  }, [currentAccount]);

  const handleLoginChange = (event) => {
    const { name, value } = event.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateChange = (event) => {
    const { name, value } = event.target;
    setCreateForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAmountChange = (event) => {
    setFormData({ amount: event.target.value });
  };

  const handleLogin = (event) => {
    event.preventDefault();
    setLoginMessage('');
    const idNumber = Number(loginForm.id);

    if (!idNumber || !loginForm.email.trim()) {
      setLoginMessage('Informe o ID e o e-mail para acessar.');
      return;
    }

    const account = accounts.find(
      (item) => item.id === idNumber && item.email?.toLowerCase() === loginForm.email.trim().toLowerCase()
    );

    if (!account) {
      setLoginMessage('Conta não identificada. Crie o login com seu nome e e-mail corporativo.');
      return;
    }

    setCurrentAccount(account);
    setView('dashboard');
    setOperationMessage(`Sessão iniciada para ${account.name}`);
    setLastCommand('Login realizado');
  };

  const handleCreateLogin = async (event) => {
    event.preventDefault();
    setLoginMessage('');

    if (!createForm.name.trim() || !createForm.email.trim()) {
      setLoginMessage('Nome e e-mail são obrigatórios para criar um login.');
      return;
    }

    const existing = accounts.find(
      (account) => account.email?.toLowerCase() === createForm.email.trim().toLowerCase()
    );

    if (existing) {
      setLoginMessage('Já existe um cliente cadastrado com esse e-mail. Utilize o login ou informe outro e-mail.');
      return;
    }

    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: createForm.name.trim(), email: createForm.email.trim() })
      });
      const body = await response.json();

      if (!response.ok) {
        throw new Error(body.error || 'Falha ao criar login.');
      }

      setAccounts((prev) => [...prev, body]);
      setCurrentAccount(body);
      setView('dashboard');
      setCreateForm({ name: '', email: '' });
      setLoginMessage('Login criado com sucesso. Bem-vindo ao dashboard.');
      setOperationMessage(`Conta criada para ${body.name}`);
      setLastCommand(`POST /api/accounts { name: '${body.name}', email: '${body.email}' }`);
    } catch (error) {
      setLoginMessage(error.message);
    }
  };

  const doRequest = async (url, opts, message, command, updateFn) => {
    try {
      const response = await fetch(url, opts);
      const body = await response.json();

      if (!response.ok) {
        throw new Error(body.error || 'Erro ao executar operação');
      }

      setOperationMessage(message);
      setLastCommand(command);
      if (updateFn) updateFn(body);
      setFormData({ amount: '' });
    } catch (error) {
      setOperationMessage(error.message);
    }
  };

  const handleDeposit = async (event) => {
    event.preventDefault();
    if (!currentAccount) return;

    await doRequest(
      `${API_BASE}/${currentAccount.id}/deposit`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Number(formData.amount) })
      },
      `Depósito de R$ ${formData.amount} na conta ${currentAccount.id}`,
      `PUT /api/accounts/${currentAccount.id}/deposit { amount: ${formData.amount} }`,
      (updatedAccount) => {
        setAccounts((prev) => prev.map((account) => (account.id === updatedAccount.id ? updatedAccount : account)));
        setCurrentAccount(updatedAccount);
      }
    );
  };

  const handleWithdraw = async (event) => {
    event.preventDefault();
    if (!currentAccount) return;

    await doRequest(
      `${API_BASE}/${currentAccount.id}/withdraw`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Number(formData.amount) })
      },
      `Saque de R$ ${formData.amount} da conta ${currentAccount.id}`,
      `PUT /api/accounts/${currentAccount.id}/withdraw { amount: ${formData.amount} }`,
      (updatedAccount) => {
        setAccounts((prev) => prev.map((account) => (account.id === updatedAccount.id ? updatedAccount : account)));
        setCurrentAccount(updatedAccount);
      }
    );
  };

  const handleDeleteClient = async (event) => {
    event.preventDefault();
    if (!currentAccount) return;

    await doRequest(
      `${API_BASE}/${currentAccount.id}`,
      { method: 'DELETE' },
      `Cliente ${currentAccount.id} excluído com sucesso`,
      `DELETE /api/accounts/${currentAccount.id}`,
      () => {
        setAccounts((prev) => prev.filter((account) => account.id !== currentAccount.id));
        setCurrentAccount(null);
        setView('login');
        setLoginMessage('Conta excluída. Crie um novo login ou use outro ID.');
      }
    );
  };

  const handleLogout = () => {
    setCurrentAccount(null);
    setView('login');
    setFormData({ amount: '' });
    setLoginMessage('Sessão encerrada. Faça login novamente para continuar.');
  };

  if (view === 'login') {
    return (
      <div className="operacoes-shell login-shell">
        <header className="operacoes-header login-header">
          <div>
            <p className="microcopy">Vetta Private Banking</p>
            <h1>Bem-vindo ao Acesso Privado</h1>
            <p className="hero-copy">
              Entre com seu ID e e-mail corporativo. Se ainda não possui cadastro, crie seu login
              agora para acessar o clube de operações confidenciais.
            </p>
          </div>
        </header>

        <a href="/" className="back-link back-home-button">Voltar para Home</a>

        <section className="login-grid">
          <article className="panel-card login-panel">
            <h2>Login do Cliente</h2>
            <form onSubmit={handleLogin} className="login-form">
              <input
                name="id"
                value={loginForm.id}
                onChange={handleLoginChange}
                placeholder="ID da conta"
                type="number"
                min="1"
                required
              />
              <input
                name="email"
                value={loginForm.email}
                onChange={handleLoginChange}
                placeholder="E-mail corporativo"
                type="email"
                required
              />
              <button type="submit">Entrar</button>
            </form>
          </article>

          <article className="panel-card login-panel secondary-panel">
            <h2>Criar novo login</h2>
            <form onSubmit={handleCreateLogin} className="login-form">
              <input
                name="name"
                value={createForm.name}
                onChange={handleCreateChange}
                placeholder="Nome completo"
                required
              />
              <input
                name="email"
                value={createForm.email}
                onChange={handleCreateChange}
                placeholder="E-mail corporativo"
                type="email"
                required
              />
              <button type="submit">Criar login</button>
            </form>
          </article>
        </section>

        {loginMessage && <div className="login-alert">{loginMessage}</div>}

        <section className="login-hint">
          <p>
            Esse ambiente é reservado. Caso não localize seu ID, crie um login usando seu nome e
            e-mail corporativo. Em seguida, acesse diretamente seu painel privado.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="operacoes-shell">
      <header className="operacoes-header">
        <div>
          <p className="microcopy">Vetta Private Banking</p>
          <h1>Bem-vindo, {currentAccount?.name}</h1>
          <p className="hero-copy">
            Operações autorizadas apenas para seu ID. Use o painel para movimentar saldo com a
            discrição e elegância que a Vetta exige.
          </p>
        </div>

        <div className="dashboard-actions">
          <span className="account-tag">Conta ID {currentAccount?.id}</span>
          <button className="btn-secondary" onClick={handleLogout} type="button">
            Sair
          </button>
        </div>
      </header>

      <a href="/" className="back-link back-home-button">Voltar para Home</a>

      <section className="operacoes-grid">
        <article className="panel-card glass-card">
          <h2>Depósito</h2>
          <form onSubmit={handleDeposit}>
            <input
              name="amount"
              value={formData.amount}
              onChange={handleAmountChange}
              placeholder="Valor (R$)"
              type="number"
              min="1"
              required
            />
            <button type="submit">Realizar Depósito</button>
          </form>
        </article>

        <article className="panel-card glass-card">
          <h2>Saque</h2>
          <form onSubmit={handleWithdraw}>
            <input
              name="amount"
              value={formData.amount}
              onChange={handleAmountChange}
              placeholder="Valor (R$)"
              type="number"
              min="1"
              required
            />
            <button type="submit">Realizar Saque</button>
          </form>
        </article>

        <article className="panel-card glass-card confirm-panel">
          <h2>Excluir Minha Conta</h2>
          <p className="panel-note">
            Essa ação remove seu login e suas operações. Utilize apenas em caso de encerramento.
          </p>
          <button className="btn-delete" onClick={handleDeleteClient} type="button">
            Excluir Conta
          </button>
        </article>
      </section>

      <section className="status-panel">
        <div className="status-card">
          <h3>Status da última operação</h3>
          <p>{operationMessage || 'Nenhuma operação executada ainda.'}</p>
        </div>
        <div className="status-card">
          <h3>Comando usado</h3>
          <p>{lastCommand || '—'}</p>
        </div>
      </section>

      <section className="accounts-panel">
        <div className="accounts-header">
          <h2>Contas Ativas</h2>
          <p>Visualize o saldo atual e acompanhe a discrição operacional.</p>
        </div>
        <div className="accounts-list">
          {accounts.length > 0 ? (
            accounts.map((account) => (
              <div
                key={account.id}
                className={`account-row ${currentAccount?.id === account.id ? 'active-account' : ''}`}
              >
                <span>ID {account.id}</span>
                <span>{account.name}</span>
                <strong>R$ {account.balance}</strong>
              </div>
            ))
          ) : (
            <p className="empty-state">Nenhuma conta encontrada no momento.</p>
          )}
        </div>
      </section>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root-operacoes'));
root.render(<OperacoesPage />);
