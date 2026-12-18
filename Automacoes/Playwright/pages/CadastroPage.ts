import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface CadastroUsuarioData {
  nome: string;
  email: string;
  cpf: string;
  telefone?: string;
  senha: string;
  confirmarSenha?: string;
  aceitarTermos?: boolean;
}

export class CadastroPage extends BasePage {
  // Campos de entrada (inputs)
  readonly nomeInput: Locator;
  readonly emailInput: Locator;
  readonly cpfInput: Locator;
  readonly telefoneInput: Locator;
  readonly senhaInput: Locator;
  readonly confirmarSenhaInput: Locator;
  readonly termosCheckbox: Locator;

  // Botões de ação e navegação
  readonly submitButton: Locator;
  readonly loginLink: Locator;

  // Mensagens de feedback e alertas
  readonly mensagemSucesso: Locator;
  readonly alertaGeral: Locator;

  // Mensagens de validação individual de campos
  readonly erroNome: Locator;
  readonly erroEmail: Locator;
  readonly erroCpf: Locator;
  readonly erroSenha: Locator;
  readonly erroConfirmarSenha: Locator;
  readonly erroTermos: Locator;

  constructor(page: Page) {
    super(page);

    // Seletores semânticos e resilientes (Role, Label, TestId)
    this.nomeInput = page.getByRole('textbox', { name: /nome completo|nome/i });
    this.emailInput = page.getByRole('textbox', { name: /e-mail|email/i });
    this.cpfInput = page.getByRole('textbox', { name: /cpf/i });
    this.telefoneInput = page.getByRole('textbox', { name: /telefone|celular/i });
    this.senhaInput = page.getByLabel(/^senha/i).or(page.locator('input[name="senha"], input[name="password"]'));
    this.confirmarSenhaInput = page.getByLabel(/confirmar senha|confirmação/i).or(page.locator('input[name="confirmarSenha"], input[name="password_confirmation"]'));
    this.termosCheckbox = page.getByRole('checkbox', { name: /termos|política/i });

    // Ações
    this.submitButton = page.getByRole('button', { name: /cadastrar|criar conta|finalizar cadastro/i });
    this.loginLink = page.getByRole('link', { name: /já tem uma conta|fazer login|entrar/i });

    // Mensagens de sucesso e alerta geral
    this.mensagemSucesso = page.getByRole('alert').filter({ hasText: /sucesso|realizado com sucesso|criada/i })
      .or(page.getByText(/cadastro realizado com sucesso|conta criada com sucesso/i));
    this.alertaGeral = page.getByRole('alert');

    // Mensagens de validação com fallbacks semânticos
    this.erroNome = page.getByText(/nome.*obrigatório|insira seu nome/i)
      .or(page.locator('[data-testid="error-nome"]'));
    this.erroEmail = page.getByText(/e-mail.*obrigatório|e-mail válido|insira um e-mail válido/i)
      .or(page.locator('[data-testid="error-email"]'));
    this.erroCpf = page.getByText(/cpf.*obrigatório|cpf inválido/i)
      .or(page.locator('[data-testid="error-cpf"]'));
    this.erroSenha = page.getByText(/senha.*obrigatória|mínimo de|senha fraca/i)
      .or(page.locator('[data-testid="error-senha"]'));
    this.erroConfirmarSenha = page.getByText(/senhas não coincidem|confirmação.*obrigatória/i)
      .or(page.locator('[data-testid="error-confirmar-senha"]'));
    this.erroTermos = page.getByText(/aceitar os termos|termos de uso.*obrigatório/i)
      .or(page.locator('[data-testid="error-termos"]'));
  }

  /**
   * Navega para a rota de cadastro.
   * @param path Caminho relativo da rota (padrão: '/cadastro')
   */
  override async navigateTo(path: string = '/cadastro'): Promise<void> {
    await super.navigateTo(path);
  }

  /**
   * Preenche os campos do formulário com base nos dados fornecidos.
   * @param dados Objeto contendo os dados do novo usuário
   */
  async preencherFormulario(dados: CadastroUsuarioData): Promise<void> {
    if (dados.nome !== undefined) {
      await this.nomeInput.fill(dados.nome);
    }
    if (dados.email !== undefined) {
      await this.emailInput.fill(dados.email);
    }
    if (dados.cpf !== undefined) {
      await this.cpfInput.fill(dados.cpf);
    }
    if (dados.telefone !== undefined) {
      await this.telefoneInput.fill(dados.telefone);
    }
    if (dados.senha !== undefined) {
      await this.senhaInput.fill(dados.senha);
    }
    if (dados.confirmarSenha !== undefined) {
      await this.confirmarSenhaInput.fill(dados.confirmarSenha);
    }
    if (dados.aceitarTermos !== undefined) {
      await this.definirAceiteTermos(dados.aceitarTermos);
    }
  }

  /**
   * Marca ou desmarca o checkbox de aceite dos termos.
   * @param aceitar Booleano indicando o estado desejado
   */
  async definirAceiteTermos(aceitar: boolean = true): Promise<void> {
    const isChecked = await this.termosCheckbox.isChecked().catch(() => false);
    if (aceitar && !isChecked) {
      await this.termosCheckbox.check();
    } else if (!aceitar && isChecked) {
      await this.termosCheckbox.uncheck();
    }
  }

  /**
   * Submete o formulário clicando no botão principal de cadastro.
   */
  async submeter(): Promise<void> {
    await this.submitButton.click();
  }

  /**
   * Fluxo completo: preenche os campos e aciona o envio.
   * @param dados Objeto contendo os dados para o cadastro
   */
  async cadastrar(dados: CadastroUsuarioData): Promise<void> {
    await this.preencherFormulario(dados);
    await this.submeter();
  }
}
