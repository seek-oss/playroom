import Playroom from '../components/Playroom/Playroom';
import { EditorProvider } from '../contexts/EditorContext';
import { StoreProvider } from '../contexts/StoreContext';
import { renderElement } from '../render';
import { setFavicon } from '../utils/setFavicon';

setFavicon();

renderElement(
  <StoreProvider>
    <EditorProvider>
      <Playroom />
    </EditorProvider>
  </StoreProvider>,
);
