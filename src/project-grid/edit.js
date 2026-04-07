import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';
import metadata from './block.json';

registerBlockType(metadata.name, {
  edit: function () {
    const blockProps = useBlockProps({ className: 'project-grid-wrapper' });
    const innerBlocksProps = useInnerBlocksProps(blockProps, {
      allowedBlocks: ['portfolio/project-card'],
    });

    return <div {...innerBlocksProps} />;
  },
  save: function () {
    const blockProps = useBlockProps.save({
      className: 'project-grid-wrapper',
    });
    const innerBlocksProps = useInnerBlocksProps.save(blockProps);

    return <div {...innerBlocksProps} />;
  },
});
