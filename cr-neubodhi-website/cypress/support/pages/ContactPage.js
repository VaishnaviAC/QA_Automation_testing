

class ContactPage {
  // ---------------------------------------------------------------------
  // Locators
  // ---------------------------------------------------------------------
  elements = {
   
    headerContactLink: () =>
      cy.get('nav a[href*="/contact"]').filter(':visible').first(),
    nameInput: () => cy.get('#contact-name'),
    emailInput: () => cy.get('#contact-email'),
    subjectInput: () => cy.get('#contact-subject'),
    messageInput: () => cy.get('#contact-message'),
    submitButton: () => cy.contains('button', "Let's Connect"),
    // Generic locator for inline validation / error messages near a field.
    // Tighten this once the exact error-message markup is confirmed.
    fieldError: (fieldSelector) =>
      cy
        .get(fieldSelector)
        .closest('div')
        .find('p, span, [role="alert"], .error, .error-message'),
  };

 

  /** Load the NeuBodhi home page */
  visitHome() {
    cy.visit('/');
    return this;
  }

 
  goToContactPage() {
    this.elements.headerContactLink().click();
    cy.url({ timeout: 15000 }).should('include', '/contact');
    cy.scrollToContactForm();
    return this;
  }

  /** Navigate directly to the Contact Us page via URL */
  visitContactPage() {
    cy.visit('/contact');
    cy.scrollToContactForm();
    return this;
  }


  safeFill(selector, value) {
    if (!value) return this;
    cy.get(selector).should('be.visible').and('not.be.disabled');
    cy.wait(300);
    cy.get(selector).clear();
    cy.get(selector).type(value, { delay: 20 });
    return this;
  }

  typeName(value) {
    return this.safeFill('#contact-name', value);
  }

  typeEmail(value) {
    return this.safeFill('#contact-email', value);
  }

  typeSubject(value) {
    return this.safeFill('#contact-subject', value);
  }

  typeMessage(value) {
    return this.safeFill('#contact-message', value);
  }

 
  fillForm(data = {}) {
    this.typeName(data.name);
    this.typeEmail(data.email);
    this.typeSubject(data.subject);
    this.typeMessage(data.message);
    return this;
  }

  clickSubmit() {
    this.elements.submitButton().click({ force: true });
    return this;
  }

  /** Focus a field, then blur it (to trigger onBlur validation) */
  blurField(fieldSelector) {
    cy.get(fieldSelector).focus().blur();
    return this;
  }

  // ---------------------------------------------------------------------
  // Assertions
  // ---------------------------------------------------------------------

  assertContactPageLoaded() {
    cy.url().should('include', '/contact');
    cy.get('#contact-name').should('be.visible');
    return this;
  }

  assertAllFieldsVisible() {
    this.elements.nameInput().should('be.visible');
    this.elements.emailInput().should('be.visible');
    this.elements.subjectInput().should('be.visible');
    this.elements.messageInput().should('be.visible');
    this.elements.submitButton().should('be.visible');
    return this;
  }

  assertSubmitDisabled() {
    this.elements.submitButton().should('be.disabled');
    return this;
  }

  assertSubmitEnabled() {
    this.elements.submitButton().should('be.enabled');
    return this;
  }

  /** Assert the field is flagged invalid (aria-invalid="true") */
  assertFieldInvalid(fieldSelector) {
    cy.get(fieldSelector).should('have.attr', 'aria-invalid', 'true');
    return this;
  }

  assertFieldValid(fieldSelector) {
    cy.get(fieldSelector).should('have.attr', 'aria-invalid', 'false');
    return this;
  }

  /** Assert a validation/error message containing the given text is visible somewhere on the page */
  assertValidationMessageVisible(textPattern) {
    cy.contains(textPattern).should('be.visible');
    return this;
  }

  /** Assert a success/confirmation message is shown after submission */
  assertSubmissionSuccess(textPattern = /thank you|message sent|success|received/i) {
    cy.contains(textPattern, { timeout: 10000 }).should('be.visible');
    return this;
  }
}

export default new ContactPage();
