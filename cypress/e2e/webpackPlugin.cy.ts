import {
  assertCodePaneContains,
  assertFirstFrameContains,
  assertPreviewContains,
  loadTypescriptPlayroom,
  selectHint,
  typeCode,
} from '../support/utils';

describe('Webpack plugin', () => {
  it('renders to frame', () => {
    loadTypescriptPlayroom();
    typeCode('<Foo />');
    assertFirstFrameContains('Foo');
  });

  it('autocompletes from static types', () => {
    loadTypescriptPlayroom();
    typeCode('<F');
    selectHint();
    typeCode(' c');
    selectHint();
    typeCode('=');
    selectHint(2);
    typeCode(' />');
    assertFirstFrameContains('Foo');
    assertCodePaneContains('<Foo color="blue" />');
  });

  it('preview mode loads correctly', () => {
    cy.visit(
      'http://localhost:9002/preview#?code=N4Igxg9gJgpiBcIA8AxCEB8r1YEIEMAnAei2LUyXJxAF8g',
    );

    assertPreviewContains('Foo\nFoo\nBar');
  });
});
