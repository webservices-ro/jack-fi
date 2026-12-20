<?php
/**
 * Plugin Name: Jack-fi Components
 * Description: Mounts reusable Jack-fi React components in WordPress.
 * Version: 0.1.38
 * Update URI: https://github.com/alexbran8/realeases-jackfi
 * Author: webservices.ro
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function jackfi_components_github_releases() {
	$cache_key = 'jackfi_components_release_repository_releases';
	$releases  = get_transient( $cache_key );

	if ( false !== $releases ) {
		return $releases;
	}

	$response = wp_remote_get(
		'https://api.github.com/repos/alexbran8/realeases-jackfi/releases?per_page=100',
		array(
			'timeout' => 5,
			'headers' => array(
				'Accept'               => 'application/vnd.github+json',
				'X-GitHub-Api-Version' => '2022-11-28',
			),
		)
	);

	if ( is_wp_error( $response ) || 200 !== wp_remote_retrieve_response_code( $response ) ) {
		return false;
	}

	$releases = json_decode( wp_remote_retrieve_body( $response ), true );
	if ( ! is_array( $releases ) ) {
		return false;
	}

	set_transient( $cache_key, $releases, 6 * HOUR_IN_SECONDS );
	return $releases;
}

function jackfi_components_latest_release() {
	$releases = jackfi_components_github_releases();
	if ( ! is_array( $releases ) ) {
		return false;
	}

	$latest = false;
	foreach ( $releases as $release ) {
		if ( ! is_array( $release ) || ! isset( $release['tag_name'] ) || ! empty( $release['draft'] ) || ! empty( $release['prerelease'] ) ) {
			continue;
		}

		$tag = $release['tag_name'];
		if ( 0 !== strpos( $tag, 'components-v' ) ) {
			continue;
		}

		$version = substr( $tag, strlen( 'components-v' ) );
		if ( ! preg_match( '/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/', $version ) ) {
			continue;
		}

		if ( $latest && ! version_compare( $version, $latest['version'], '>' ) ) {
			continue;
		}

		$asset_name = 'jackfi-components-' . $version . '.zip';
		$package    = false;
		foreach ( isset( $release['assets'] ) && is_array( $release['assets'] ) ? $release['assets'] : array() as $asset ) {
			if ( ! is_array( $asset ) || $asset_name !== ( $asset['name'] ?? '' ) || empty( $asset['browser_download_url'] ) ) {
				continue;
			}

			$package_url = esc_url_raw( $asset['browser_download_url'] );
			$url_parts   = wp_parse_url( $package_url );
			$expected    = '/alexbran8/realeases-jackfi/releases/download/' . $tag . '/' . $asset_name;
			if (
				is_array( $url_parts )
				&& 'https' === ( $url_parts['scheme'] ?? '' )
				&& 'github.com' === ( $url_parts['host'] ?? '' )
				&& $expected === ( $url_parts['path'] ?? '' )
			) {
				$package = $package_url;
				break;
			}
		}

		if ( ! $package ) {
			continue;
		}

		$latest = array(
			'version' => $version,
			'url'     => 'https://github.com/alexbran8/realeases-jackfi/releases/tag/' . rawurlencode( $tag ),
			'package' => $package,
		);
	}

	return $latest;
}

function jackfi_components_filter_plugin_updates( $transient ) {
	$plugin_file = plugin_basename( __FILE__ );
	if ( ! is_object( $transient ) || empty( $transient->checked[ $plugin_file ] ) ) {
		return $transient;
	}

	$release = jackfi_components_latest_release();
	if ( ! is_array( $release ) || ! version_compare( $transient->checked[ $plugin_file ], $release['version'], '<' ) ) {
		return $transient;
	}

	if ( ! isset( $transient->response ) || ! is_array( $transient->response ) ) {
		$transient->response = array();
	}

	$transient->response[ $plugin_file ] = array(
		'slug'        => 'jackfi-components',
		'plugin'      => $plugin_file,
		'new_version' => $release['version'],
		'url'         => $release['url'],
		'package'     => $release['package'],
	);

	return $transient;
}
add_filter( 'pre_set_site_transient_update_plugins', 'jackfi_components_filter_plugin_updates' );
add_filter( 'site_transient_update_plugins', 'jackfi_components_filter_plugin_updates' );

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
