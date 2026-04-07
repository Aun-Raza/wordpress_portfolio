import {
  RichText,
  useBlockProps,
  InspectorControls,
  MediaUpload,
  MediaUploadCheck,
  InnerBlocks,
} from '@wordpress/block-editor';
import { Button, PanelBody, PanelRow, Popover } from '@wordpress/components';
import apiFetch from '@wordpress/api-fetch';
import { useEffect } from '@wordpress/element';

export default function Edit(props) {
  const { attributes, setAttributes } = props;
  const blockProps = useBlockProps({ className: 'project-card' });

  useEffect(() => {
    if (props.attributes.imgID) {
      async function init() {
        const response = await apiFetch({
          path: `/wp/v2/media/${props.attributes.imgID}`,
          method: 'GET',
        });
        props.setAttributes({
          imgURL: response.media_details.sizes.projectPortrait.source_url,
        });
      }
      init();
    }
  }, [props.attributes.imgID]);

  function onFileSelect(x) {
    setAttributes({
      imgID: x.id,
    });
  }

  return (
    <div {...blockProps}>
      <InspectorControls>
        <PanelBody title="Project Image" initialOpen={true}>
          <PanelRow>
            <MediaUploadCheck>
              <MediaUpload
                onSelect={onFileSelect}
                value={attributes.imgID}
                allowedTypes={['image']}
                render={({ open }) => (
                  <Button onClick={open}>
                    {attributes.imgID ? 'Change image' : 'Choose image'}
                  </Button>
                )}
              />
            </MediaUploadCheck>
          </PanelRow>
        </PanelBody>
      </InspectorControls>

      <div className="project-card__image-wrap">
        <div
          className="project-card__image"
          style={{
            backgroundImage: `url('${
              attributes.imgURL || projectCard.fallbackimage
            }')`,
          }}
        />
      </div>

      <div className="project-card__body">
        <RichText
          tagName="h3"
          className="project-card__title"
          value={attributes.heading}
          onChange={(value) => setAttributes({ heading: value })}
          placeholder="Project title"
        />

        <RichText
          tagName="p"
          className="project-card__description"
          value={attributes.description}
          onChange={(value) => setAttributes({ description: value })}
          placeholder="Project description"
        />

        <div className="project-card__footer">
          <div className="project-card__tech">
            <span className="project-card__tech-label">Tech stack:</span>
            <RichText
              tagName="span"
              className="project-card__tech-list"
              value={attributes.tech}
              onChange={(value) => setAttributes({ tech: value })}
              placeholder="Project tech"
            />
          </div>

          <div className="project-card__actions">
            <InnerBlocks allowedBlocks={['portfolio/project-button']} />
          </div>
        </div>
      </div>
    </div>
  );
}
