<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function sommerce_github_releases() {
	$cache_key = 'jackfi_release_repository_releases';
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

function sommerce_latest_theme_release() {
	$releases = sommerce_github_releases();
	if ( ! is_array( $releases ) ) {
		return false;
	}

	$latest = false;
	foreach ( $releases as $release ) {
		if ( ! is_array( $release ) || ! isset( $release['tag_name'] ) || ! empty( $release['draft'] ) || ! empty( $release['prerelease'] ) ) {
			continue;
		}

		$tag = $release['tag_name'];
		if ( 0 !== strpos( $tag, 'theme-v' ) ) {
			continue;
		}

		$version = substr( $tag, strlen( 'theme-v' ) );
		if ( ! preg_match( '/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/', $version ) ) {
			continue;
		}

		if ( $latest && ! version_compare( $version, $latest['version'], '>' ) ) {
			continue;
		}

		$packages = array();
		foreach ( array(
			'sommerce'       => 'sommerce.zip',
			'sommerce-child' => 'sommerce-child.zip',
		) as $stylesheet => $asset_name ) {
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
					$packages[ $stylesheet ] = $package_url;
					break;
				}
			}
		}

		if ( 2 !== count( $packages ) ) {
			continue;
		}

		$latest = array(
			'version'  => $version,
			'url'      => 'https://github.com/alexbran8/realeases-jackfi/releases/tag/' . rawurlencode( $tag ),
			'packages' => $packages,
		);
	}

	return $latest;
}

function sommerce_filter_theme_updates( $transient ) {
	if ( ! is_object( $transient ) || empty( $transient->checked ) || ! is_array( $transient->checked ) ) {
		return $transient;
	}

	$release = sommerce_latest_theme_release();
	if ( ! is_array( $release ) ) {
		return $transient;
	}

	if ( ! isset( $transient->response ) || ! is_array( $transient->response ) ) {
		$transient->response = array();
	}

	foreach ( $release['packages'] as $stylesheet => $package ) {
		if ( empty( $transient->checked[ $stylesheet ] ) || ! version_compare( $transient->checked[ $stylesheet ], $release['version'], '<' ) ) {
			continue;
		}

		$transient->response[ $stylesheet ] = array(
			'theme'       => $stylesheet,
			'new_version' => $release['version'],
			'url'         => $release['url'],
			'package'     => $package,
		);
	}

	return $transient;
}
add_filter( 'pre_set_site_transient_update_themes', 'sommerce_filter_theme_updates' );
