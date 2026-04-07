import './index.scss';

import { registerBlockType } from '@wordpress/blocks';
import metadata from './block.json';
import Edit from './edit';

registerBlockType(metadata.name, {
  edit: Edit,
  save: function () {
    // Dynamic block: rendering is handled by render.php.
    return null;
  },
});

