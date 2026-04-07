import apiFetch from '@wordpress/api-fetch';
import {
  useBlockProps,
  InnerBlocks,
  InspectorControls,
  MediaUpload,
  MediaUploadCheck,
} from '@wordpress/block-editor';
import { Button, PanelBody, PanelRow } from '@wordpress/components';
import { useEffect } from '@wordpress/element';

export default function Edit(props) {
  const blockProps = useBlockProps();

  useEffect(() => {
    if (props.attributes.imgID) {
      async function init() {
        const response = await apiFetch({
          path: `/wp/v2/media/${props.attributes.imgID}`,
          method: 'GET',
        });
        console.log(response);
        props.setAttributes({
          imgURL: response.media_details.sizes.squarePortrait.source_url,
        });
      }
      init();
    }
  }, [props.attributes.imgID]);

  function onFileSelect(x) {
    props.setAttributes({ imgID: x.id });
  }

  return (
    <div {...blockProps}>
      <InspectorControls>
        <PanelBody title="Profile Image" initialOpen={true}>
          <PanelRow>
            <MediaUploadCheck>
              <MediaUpload
                onSelect={onFileSelect}
                value={props.attributes.imgID}
                render={({ open }) => (
                  <Button onClick={open}>Choose Image</Button>
                )}
              />
            </MediaUploadCheck>
          </PanelRow>
        </PanelBody>
      </InspectorControls>
      <section class="hero hero--wp-block">
        <div class="hero__inner">
          <div class="hero__col hero__col--text">
            <h1 class="hero__title">
              <InnerBlocks
                allowedBlocks={['portfolio/hero-font', 'core/social-links']}
              />
            </h1>
          </div>

          <div class="hero__col hero__col--image">
            <div class="hero__avatar-wrap">
              <div class="hero__avatar-inner">
                <img
                  src={`${props.attributes.imgURL ?? ''}`}
                  alt="<?php esc_attr_e( 'Portrait of Pavan MG', 'portfolio' ); ?>"
                  class="hero__avatar"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
