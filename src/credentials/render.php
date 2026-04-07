<?php
/**
 * Credentials block render callback.
 *
 * @param array  $attributes Block attributes.
 * @param string $content    Block content (unused).
 * @return string
 */

$rows = isset( $attributes['rows'] ) && is_array( $attributes['rows'] ) ? $attributes['rows'] : [];
$wrapper_attributes = get_block_wrapper_attributes( [ 'class' => 'credentials-wrapper' ] );
?>
<div <?php echo $wrapper_attributes; ?>>
	<div class="credentials" id="credentials">
		<?php foreach ( $rows as $row ) :
			$job_title = isset( $row['jobTitle'] ) ? $row['jobTitle'] : '';
			$full_time = isset( $row['fullTime'] ) ? $row['fullTime'] : '';
			$company   = isset( $row['name'] ) ? $row['name'] : '';
			$location  = isset( $row['location'] ) ? $row['location'] : '';
			$duration  = isset( $row['duration'] ) ? $row['duration'] : '';
		?>
			<div class="credentials__row">
				<div class="credentials__left-flex">
					<div class="credentials__job-title"><?php echo esc_html( $job_title ); ?></div>
					<div class="credentials__badge"><?php echo esc_html( $full_time ); ?></div>
				</div>

				<div class="credentials__right-flex">
					<div class="credentials__cell credentials__company">
						<span class="credentials__icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" role="img" aria-label="">
								<path d="M4 21V3h14v18H4Zm2-2h10V5H6v14Zm2-2h2v-2H8v2Zm0-4h2v-2H8v2Zm0-4h2V9H8v2Zm4 8h2v-2h-2v2Zm0-4h2v-2h-2v2Zm0-4h2V9h-2v2Z" />
							</svg>
						</span>
						<span class="credentials__text"><?php echo esc_html( $company ); ?></span>
					</div>

					<div class="credentials__cell credentials__location">
						<span class="credentials__icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" role="img" aria-label="">
								<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 7a2.5 2.5 0 0 1 0 4.5Z" />
							</svg>
						</span>
						<span class="credentials__text"><?php echo esc_html( $location ); ?></span>
					</div>

					<div class="credentials__cell credentials__duration">
						<span class="credentials__icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" role="img" aria-label="">
								<path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 6H5v12h14V8Z" />
							</svg>
						</span>
						<span class="credentials__text"><?php echo esc_html( $duration ); ?></span>
					</div>
				</div>
			</div>
		<?php endforeach; ?>
	</div>
</div>

