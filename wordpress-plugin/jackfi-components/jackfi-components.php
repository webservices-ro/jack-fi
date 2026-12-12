<?php
/**
 * Plugin Name: Jack-fi Components
 * Description: Mounts reusable Jack-fi React components in WordPress.
 * Version: 0.1.11
 * Author: Jack-fi
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function jackfi_components_enqueue_assets() {
	$asset_path = plugin_dir_path( __FILE__ ) . 'assets/';
	$asset_url = plugin_dir_url( __FILE__ ) . 'assets/';
	$script = $asset_path . 'jackfi-components.js';
	$style = $asset_path . 'jackfi-components.css';

	if ( is_readable( $style ) ) {
		wp_enqueue_style(
			'jackfi-components',
			$asset_url . 'jackfi-components.css',
			array(),
			(string) filemtime( $style )
		);
	}

	if ( is_readable( $script ) ) {
		wp_enqueue_script(
			'jackfi-components',
			$asset_url . 'jackfi-components.js',
			array(),
			(string) filemtime( $script ),
			true
		);
	}
}
add_action( 'wp_enqueue_scripts', 'jackfi_components_enqueue_assets', 30 );
