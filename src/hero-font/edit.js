import {
  RichText,
  BlockControls,
  useBlockProps,
} from '@wordpress/block-editor';
import { ToolbarGroup, ToolbarButton } from '@wordpress/components';

export function Edit(props) {
  function handleTextChange(x) {
    props.setAttributes({ text: x });
  }

  function toggleHighlight() {
    props.setAttributes({ isHighlighted: !props.attributes.isHighlighted });
  }

  // Swap the class based on the toggle state
  const currentClass = props.attributes.isHighlighted
    ? 'hero__title-highlight'
    : 'hero__title-line';

  const blockProps = useBlockProps();

  return (
    <div {...blockProps}>
      <BlockControls>
        <ToolbarGroup>
          <ToolbarButton
            icon="admin-appearance" // Uses built-in WordPress dashicons
            label="Toggle Highlight"
            isActive={props.attributes.isHighlighted}
            onClick={toggleHighlight}
          />
        </ToolbarGroup>
      </BlockControls>
      <RichText
        allowedFormats={['core/bold', 'core/italic']}
        tagName="span"
        className={currentClass}
        value={props.attributes.text}
        onChange={handleTextChange}
      />
    </div>
  );
}

export function Save(props) {
  const currentClass = props.attributes.isHighlighted
    ? 'hero__title-highlight'
    : 'hero__title-line';

  return (
    <RichText.Content
      tagName="span"
      value={props.attributes.text}
      className={currentClass}
    />
  );
}
