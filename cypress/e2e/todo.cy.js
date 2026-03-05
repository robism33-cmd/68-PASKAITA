describe("To-Do APP EZE", () => {
  beforeEach(() => {
    cy.visit("http://127.0.0.1:5500/index.html");
  });

  it("prideda nauja uzduoti", () => {
    cy.get("#todo-input").type("Mokytis cypress");
    cy.get("#add-btn").click();

    cy.get("#todo-list").should("contain", "Mokytis cypress");

    // trinam pirmą todo
    cy.get('[data-cy="deleteBtn"]').first().click();

    cy.get("#todo-list").should("not.contain", "Mokytis cypress");
  });
});
