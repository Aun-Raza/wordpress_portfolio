<?php
/**
 * Hero block render callback.
 *
 * @param array  $attributes Block attributes.
 * @param string $content    Block content.
 * @return string
 */

  $hero_image_url = "http://portfolio-wordpress.local/wp-content/uploads/2026/03/reagan.jpg";
  if ($attributes["imgURL"]) {
    $hero_image_url = $attributes["imgURL"];
  }

?>
<section class="hero hero--wp-block" id="home">
	<div class="hero__inner">
		<div class="hero__col hero__col--text">
			<h1 class="hero__title">
        <?php echo $content ?>
			</h1>
		</div>

		<div class="hero__col hero__col--image">
			<div class="hero__avatar-wrap">
				<div class="hero__avatar-inner">
          <img
						src="<?php echo esc_url( $hero_image_url ); ?>"
						alt="<?php esc_attr_e( 'Portrait of Pavan MG', 'portfolio' ); ?>"
						class="hero__avatar"
					/>
				</div>
			</div>
		</div>
	</div>
</section>