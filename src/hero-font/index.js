import './index.scss';

import { registerBlockType } from '@wordpress/blocks';
import metadata from './block.json';
import { Edit, Save } from './edit';

registerBlockType(metadata.name, {
  edit: Edit,
  save: Save,
});
