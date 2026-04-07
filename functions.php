<?php

function added_features() {
  add_theme_support("title-tag");
  add_theme_support("editor-styles");
  add_image_size("squarePortrait", 308, 309, true);
  add_image_size("projectPortrait", 308, 231, true);
  register_nav_menu("navigationMenu", "Navigation Menu");
}

add_action("after_setup_theme", "added_features");

function load_scripts_and_styles() {
  wp_enqueue_style( 'portfolio_website_styles', get_theme_file_uri( 'build/style-index.css' ) );
  wp_enqueue_style( 'portfolio_website_extra_styles', get_theme_file_uri( 'build/index.css' ) );

  if (defined( 'GOOGLE_MAPS_API_KEY')) {
      $googleMapUri = '//maps.googleapis.com/maps/api/js?key=' . GOOGLE_MAPS_API_KEY;
      wp_enqueue_script('googleMap', $googleMapUri, NULL, '1.0', true);
  }

  wp_enqueue_script( 'portfolio_website-js', get_theme_file_uri( '/build/index.js' ), array("googleMap"), '1.0', true);
}

add_action( 'wp_enqueue_scripts', 'load_scripts_and_styles' );

function register_blocks() {
  register_block_type_from_metadata(__DIR__ . "/build/hero-font");
  register_block_type_from_metadata(__DIR__ . "/build/hero");
  register_block_type_from_metadata(__DIR__ . "/build/tech-grid");
  register_block_type_from_metadata(__DIR__ . "/build/project-grid");
  register_block_type_from_metadata(__DIR__ . "/build/project-card");
  register_block_type_from_metadata(__DIR__ . "/build/project-button");
  register_block_type_from_metadata(__DIR__ . "/build/credentials");
  
  wp_localize_script("wp-editor", "projectCard", ["fallbackimage" => get_theme_file_uri("/images/project_img.png")]);
}

add_action( 'init', 'register_blocks' );