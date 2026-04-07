import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

export function Edit(props) {
  const blockProps = useBlockProps({ className: 'tech-grid-wrapper' });

  const innerBlocksProps = useInnerBlocksProps(blockProps, {
    allowedBlocks: ['core/image'],
  });

  return <div {...innerBlocksProps} />;
}

export function Save(props) {
  // Do the same for the Save function!
  const blockProps = useBlockProps.save({ className: 'tech-grid-wrapper' });
  const innerBlocksProps = useInnerBlocksProps.save(blockProps);

  return <div className="tech" {...innerBlocksProps} />;
}
