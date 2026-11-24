import {
  assertCodePaneContains,
  assertFirstFrameContains,
  assertPreviewContains,
  loadWebpackPlayroom,
  selectHint,
  typeCode,
} from '../support/utils';

describe('Webpack plugin', () => {
  it('renders to frame', () => {
    loadWebpackPlayroom();
    typeCode('<Foo />');
    assertFirstFrameContains('Foo');
  });

  it('autocompletes from static types', () => {
    loadWebpackPlayroom();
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
      'http://localhost:9003/preview#?code=N4Igxg9gJgpiBcIA8AxCEB8r1YEIEMAnAei2LUyXJxAF8g',
    );

    assertPreviewContains('Foo\nFoo\nBar');
  });
});
