import Preview from '../components/Preview/Preview';
import { renderElement } from '../render';
import { UrlParams } from '../utils/params';
import { setFavicon } from '../utils/setFavicon';

setFavicon();

renderElement(
  <UrlParams decodeUrl>
    {({ code, themeName, title }) => (
      <Preview title={title} code={code} themeName={themeName} />
    )}
  </UrlParams>,
);
