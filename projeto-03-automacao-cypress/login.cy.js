describe('Testes de Login - SauceDemo', () => {
  beforeEach(() => {
    // Executa antes de cada teste: abre a página de login
    cy.visit('https://www.saucedemo.com/')
  })

  it('Deve fazer login com sucesso com usuário válido', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // Valida se redirecionou para a página de produtos
    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('have.text', 'Products')
  })

  it('Deve exibir mensagem de erro para usuário bloqueado', () => {
    cy.get('[data-test="username"]').type('locked_out_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // Valida a mensagem de erro exibida na tela
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Sorry, this user has been locked out.')
  })
})
