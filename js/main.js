import { renderThumbnails } from './thumbnails';
import { getData } from './api';
import { showDataErrorMessage } from './util';

import './img-upload-form';
import './effects';

getData()
  .then((picture) => {
    renderThumbnails(picture);
  })
  .catch(() => {
    showDataErrorMessage();
  });

