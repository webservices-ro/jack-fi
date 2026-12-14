<?php
/**
 * Plugin Name: Jack-fi Components
 * Description: Mounts reusable Jack-fi React components in WordPress.
 * Version: 0.1.35
 * Author: webservices.ro
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'jackfi_components_enqueue_assets' ) ) {
	/** Load the React application; component discovery and mounting happen in JavaScript. */
	function jackfi_components_enqueue_assets() {
		$assets = array(
			'css' => 'assets/jackfi-components.css',
			'js'  => 'assets/jackfi-components.js',
		);

		foreach ( $assets as $type => $relative_path ) {
			$file = plugin_dir_path( __FILE__ ) . $relative_path;

			if ( ! is_readable( $file ) ) {
				continue;
			}

			$url     = plugins_url( $relative_path, __FILE__ );
			$version = (string) filemtime( $file );

			if ( 'css' === $type ) {
				wp_enqueue_style( 'jackfi-components', $url, array(), $version );
			} else {
				wp_enqueue_script( 'jackfi-components', $url, array(), $version, true );
			}
		}
	}

	add_action( 'wp_enqueue_scripts', 'jackfi_components_enqueue_assets', 30 );
}
