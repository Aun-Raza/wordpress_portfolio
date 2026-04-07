import { link } from '@wordpress/icons';
import {
  ToolbarGroup,
  ToolbarButton,
  Popover,
  Button,
  PanelBody,
  PanelRow,
} from '@wordpress/components';
import {
  RichText,
  BlockControls,
  __experimentalLinkControl as LinkControl,
  InspectorControls,
  useBlockProps,
  MediaUploadCheck,
  MediaUpload,
} from '@wordpress/block-editor';
import { useState } from '@wordpress/element';

export function Edit(props) {
  const [isLinkPickerVisible, setIsLinkPickerVisible] = useState(false);

  function handleTextChange(x) {
    props.setAttributes({ text: x });
  }

  function buttonHandler() {
    setIsLinkPickerVisible((prev) => !prev);
  }

  function handleLinkChange(newLink) {
    props.setAttributes({ linkObject: newLink });
  }

  function onFileSelect(x) {
    props.setAttributes({ svgId: x.id, svgUrl: x.url });
  }

  const blockProps = useBlockProps();

  return (
    <div {...blockProps}>
      <BlockControls>
        <ToolbarGroup>
          <ToolbarButton onClick={buttonHandler} icon={link} />
        </ToolbarGroup>
      </BlockControls>
      <InspectorControls>
        <PanelBody title="SVG" initialOpen={true}>
          <PanelRow>
            <MediaUploadCheck>
              <MediaUpload
                onSelect={onFileSelect}
                value={props.attributes.svgId}
                render={({ open }) => (
                  <Button onClick={open}>Choose SVG</Button>
                )}
              />
            </MediaUploadCheck>
          </PanelRow>
        </PanelBody>
      </InspectorControls>
      <a className="project-card__button">
        {props.attributes.svgUrl ? (
          <img src={props.attributes.svgUrl} alt="" aria-hidden="true" />
        ) : (
          link
        )}
        <RichText
          allowedFormats={[]}
          tagName="span"
          value={props.attributes.text}
          onChange={handleTextChange}
        />
      </a>
      {isLinkPickerVisible && (
        <Popover
          position="middle center"
          onFocusOutside={() => setIsLinkPickerVisible(false)}
        >
          <LinkControl
            settings={[]}
            value={props.attributes.linkObject}
            onChange={handleLinkChange}
          />
          <Button
            variant="primary"
            onClick={buttonHandler}
            style={{ display: 'block', width: '100%' }}
          >
            Confirm Link
          </Button>
        </Popover>
      )}
    </div>
  );
}

export function Save(props) {
  return (
    <a href={props.attributes.linkObject.url} className="project-card__button">
      {props.attributes.svgUrl ? (
        <img
          src={props.attributes.svgUrl}
          className="project-card__button-icon"
          alt=""
          aria-hidden="true"
        />
      ) : (
        link
      )}
      {props.attributes.text}
    </a>
  );
}
