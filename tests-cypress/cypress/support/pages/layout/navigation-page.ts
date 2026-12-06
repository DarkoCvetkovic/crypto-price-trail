export const navigationPage = {
  open: (path: string) => cy.visit(path),
  verifyPath: (path: string) => cy.location('pathname').should('eq', path),
}
