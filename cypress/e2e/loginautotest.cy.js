describe('Account login and register tests', function () {

    const uniqueId = Date.now();
    const randomEmail = `sasha_${uniqueId}@neonwarden.com`;
    const randomLogin = `Alexandra_${uniqueId}`;
    const existingLogin = 'AlexandraSchlick';
    const currentPass = 'Alexandra1234';
    const newPass = 'Alexandra123';

    beforeEach(() => {
        cy.visit('https://automationteststore.com/');
        cy.get('#customer_menu_top > li > a').click();
    });

    it('Positive case: register account', function () {
        cy.get('#accountFrm > fieldset > .btn').click();
        cy.get('#AccountFrm_firstname').type('Alexandra');
        cy.get('#AccountFrm_lastname').type('Schlick');
        cy.get('#AccountFrm_email').type(randomEmail);
        cy.get('#AccountFrm_address_1').type('Ile street');
        cy.get('#AccountFrm_city').type('Astana');
        cy.get('#AccountFrm_country_id').select('Kazakhstan').should('have.value', '109');
        cy.get('#AccountFrm_postcode').type('010009');
        cy.get('#AccountFrm_zone_id option[value="1720"]').should('exist');
        cy.get('#AccountFrm_zone_id').select('Astana City').should('have.value', '1720');
        cy.get('#AccountFrm_loginname').type(randomLogin);
        cy.get('#AccountFrm_password').type(currentPass);
        cy.get('#AccountFrm_confirm').type(currentPass);
        cy.get('#AccountFrm_newsletter1').check();
        cy.get('#AccountFrm_agree').check();
        cy.get('#AccountFrm > div.form-group > div > div > button').click();
        cy.get('.maintext').should('contain', 'Your Account Has Been Created!');
    });

    it('Positive case: login account', function () {
        cy.get('#loginFrm_loginname').type(existingLogin);
        cy.get('#loginFrm_password').type(currentPass);
        cy.get('#loginFrm > fieldset > .btn').click();
        cy.get('.maintext').should('contain', 'My Account');
    });

    it('Positive case: logout account', function () {
        cy.get('#loginFrm_loginname').type(existingLogin);
        cy.get('#loginFrm_password').type(currentPass);
        cy.get('#loginFrm > fieldset > .btn').click();
        cy.get('.maintext').should('contain', 'My Account');
        cy.get('.side_account_list > :nth-child(10) > a').click();
        cy.get('.maintext').should('contain', 'Account Logout');
    });

    it('Negative case: login account with wrong password', function () {
        cy.get('#loginFrm_loginname').type(existingLogin);
        cy.get('#loginFrm_password').type(newPass);
        cy.get('#loginFrm > fieldset > .btn').click();
        cy.get('.alert').should('contain', 'Error: Incorrect login or password');
    });

    it('Negative case: login account with wrong username', function () {
        cy.get('#loginFrm_loginname').type('WrongUsername12345');
        cy.get('#loginFrm_password').type(currentPass);
        cy.get('#loginFrm > fieldset > .btn').click();
        cy.get('.alert').should('contain', 'Error: Incorrect login or password');
    });

    it('Negative case: login account with empty fields', function () {
        cy.get('#loginFrm > fieldset > .btn').click();
        cy.get('.alert').should('contain', 'Error: Incorrect login or password');
    });

    it('Positive case: change password and verify old password fails', function () {
        cy.get('#loginFrm_loginname').type(existingLogin);
        cy.get('#loginFrm_password').type(currentPass);
        cy.get('#loginFrm > fieldset > .btn').click();
        cy.get('.nav-dash > :nth-child(2) > a').click();
        cy.get('#PasswordFrm_current_password').type(currentPass);
        cy.get('#PasswordFrm_password').type(newPass);
        cy.get('#PasswordFrm_confirm').type(newPass);
        cy.get('.col-md-12 > .btn-orange').click();
        cy.get('.alert').should('contain', 'Success: Your password has been successfully updated.');
        cy.get('.side_account_list > :nth-child(10) > a').click();
        cy.get('#customer_menu_top > li > a').click();
        cy.get('#loginFrm_loginname').type(existingLogin);
        cy.get('#loginFrm_password').type(currentPass);
        cy.get('#loginFrm > fieldset > .btn').click();
        cy.get('.alert').should('contain', 'Error: Incorrect login or password');
        cy.get('#loginFrm_loginname').clear().type(existingLogin);
        cy.get('#loginFrm_password').clear().type(newPass);
        cy.get('#loginFrm > fieldset > .btn').click();
        cy.get('.nav-dash > :nth-child(2) > a').click();
        cy.get('#PasswordFrm_current_password').type(newPass);
        cy.get('#PasswordFrm_password').type(currentPass);
        cy.get('#PasswordFrm_confirm').type(currentPass);
        cy.get('.col-md-12 > .btn-orange').click();
    });

});