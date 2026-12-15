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

if ( ! function_exists( 'jackfi_components_randomize_product_query' ) ) {
	/** Randomize WooCommerce catalog results without changing the active filters. */
	function jackfi_components_randomize_product_query( $query ) {
		if ( isset( $_GET['orderby'] ) && '' !== $_GET['orderby'] ) {
			return;
		}

		$query->set( 'orderby', 'rand' );
	}

	add_action( 'woocommerce_product_query', 'jackfi_components_randomize_product_query', 99 );

	/** Override a theme-supplied catalog order unless the visitor chose one explicitly. */
	function jackfi_components_random_catalog_ordering_args( $args ) {
		if ( isset( $_GET['orderby'] ) && '' !== $_GET['orderby'] ) {
			return $args;
		}

		$args['orderby'] = 'rand';
		$args['order']   = '';
		return $args;
	}

	add_filter( 'woocommerce_get_catalog_ordering_args', 'jackfi_components_random_catalog_ordering_args', 99 );

	/** Ensure the catalog query uses SQL random ordering when no sort was selected. */
	function jackfi_components_random_catalog_sql_orderby( $orderby, $query ) {
		if ( is_admin() || ! $query->is_main_query() || 'product' !== $query->get( 'post_type' ) ) {
			return $orderby;
		}

		if ( isset( $_GET['orderby'] ) && '' !== $_GET['orderby'] && 'rand' !== $_GET['orderby'] ) {
			return $orderby;
		}

		return 'RAND()';
	}

	add_filter( 'posts_orderby', 'jackfi_components_random_catalog_sql_orderby', 99, 2 );

	/** Make random ordering the visible default in the catalog sorting dropdown. */
	function jackfi_components_random_catalog_orderby( $default_orderby ) {
		return 'rand';
	}

	add_filter( 'woocommerce_default_catalog_orderby', 'jackfi_components_random_catalog_orderby' );

	/** Keep an explicit random option available and selected for the default query. */
	function jackfi_components_catalog_orderby_options( $options ) {
		$options = array( 'rand' => 'Default' ) + $options;
		return $options;
	}

	add_filter( 'woocommerce_catalog_orderby', 'jackfi_components_catalog_orderby_options' );
}
