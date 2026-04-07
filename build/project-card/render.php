<?php
/**
 * Project Card block render callback.
 *
 * @param array  $attributes Block attributes.
 * @param string $content    Block content (unused).
 * @return string
 */

$heading     = ! empty( $attributes['heading'] ) ? $attributes['heading'] : 'Project Title goes here';
$description = ! empty( $attributes['description'] ) ? $attributes['description'] : 'This is sample project description lorem ipsum generator for dummy content.';
$image_url   = ! empty( $attributes['imgURL'] ) ? $attributes['imgURL'] : get_theme_file_uri('/images/project_img.png');;

?>
<article class="project-card">
	<div class="project-card__image-wrap">
		<?php if ( $image_url ) : ?>
			<div
				class="project-card__image"
				style="background-image: url('<?php echo esc_url( $image_url ); ?>');"
			></div>
		<?php else : ?>
			<div class="project-card__image project-card__image--placeholder"></div>
		<?php endif; ?>
	</div>

	<div class="project-card__body">
		<h3 class="project-card__title">
			<?php echo esc_html( $heading ); ?>
		</h3>

		<p class="project-card__description">
			<?php echo esc_html( $description ); ?>
		</p>

		<div class="project-card__footer">
			<div class="project-card__tech">
				<span class="project-card__tech-label"><?php esc_html_e( 'Tech stack:', 'portfolio' ); ?></span>
				<span class="project-card__tech-list">HTML, JavaScript, SASS, React</span>
			</div>

			<div class="project-card__actions">
				<?php echo $content ?>
			</div>
		</div>
	</div>
</article>

