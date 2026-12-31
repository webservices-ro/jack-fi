<?php
/**
 * @package WordPress
 * @subpackage YIW Themes
 * 
 * Here the first hentry of theme, when all theme will be loaded.
 * On new update of theme, you can not replace this file.
 * You will write here all your custom functions, they remain after upgrade.
 */                                                                               

// include all framework
require_once dirname(__FILE__) . '/core/core.php';
require_once dirname(__FILE__) . '/inc/release-updater.php';
add_action( 'wp_enqueue_scripts', 'yiw_enqueue_woocommerce_assets', 30 );
remove_action( 'woocommerce_before_main_content', 'woocommerce_breadcrumb', 20 );

function sommerce_catalog_orderby_labels( $options ) {
	if ( isset( $options['popularity'] ) ) {
		$options['popularity'] = 'Sortează după popularitate';
	}

	return $options;
}
add_filter( 'woocommerce_catalog_orderby', 'sommerce_catalog_orderby_labels', 20 );

/**
 * Apply product category and taxonomy filters to legacy routes and product searches.
 * WooCommerce filters use the main query to calculate available producers.
 */
function sommerce_scope_category_archive_query( $query ) {
	if ( is_admin() || ! $query->is_main_query() ) {
		return;
	}

	$is_producer_archive = $query->is_tax()
		&& in_array( $query->get( 'taxonomy' ), array( 'producator', 'producer', 'brand', 'pa_producator', 'pa_producer', 'pa_brand', 'product_brand' ), true );
	$category = false;
	if ( ! $is_producer_archive ) {
		$path = trim( (string) wp_parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH ), '/' );
		$segments = array_values( array_filter( explode( '/', $path ) ) );
		for ( $segment_count = count( $segments ); $segment_count > 0 && ! $category; $segment_count-- ) {
			$category = get_term_by( 'slug', sanitize_title( implode( '-', array_slice( $segments, -$segment_count ) ) ), 'product_cat' );
		}
		if ( ! $category ) {
			foreach ( array_reverse( $segments ) as $segment ) {
				$category = get_term_by( 'slug', sanitize_title( $segment ), 'product_cat' );
				if ( $category ) break;
			}
		}
	}

	$is_product_search = $query->is_search() && in_array( 'product', (array) $query->get( 'post_type' ), true );
	if ( ! $category && ! $is_product_search && ! $is_producer_archive ) {
		return;
	}

	$tax_query = (array) $query->get( 'tax_query' );
	$has_category_filter = ! empty( $_GET['filter_product_cat'] );
	if ( $category && ! $has_category_filter ) {
		$tax_query[] = array(
			'taxonomy' => 'product_cat',
			'field'    => 'term_id',
			'terms'    => (int) $category->term_id,
		);
	}
	$query->set( 'tax_query', $tax_query );

	foreach ( array( 'product_cat', 'producator', 'producer', 'brand' ) as $filter_name ) {
		$request_key = 'filter_' . $filter_name;
		if ( empty( $_GET[ $request_key ] ) ) {
			continue;
		}

		$taxonomy = 'product_cat' === $filter_name ? 'product_cat' : '';
		if ( ! $taxonomy ) {
			foreach ( array( 'pa_' . $filter_name, 'product_' . $filter_name, $filter_name ) as $candidate ) {
				if ( taxonomy_exists( $candidate ) ) {
					$taxonomy = $candidate;
					break;
				}
			}
		}
		if ( ! $taxonomy ) {
			continue;
		}

		$terms = array_map( 'sanitize_title', (array) wp_unslash( $_GET[ $request_key ] ) );
		$tax_query[] = array(
			'taxonomy' => $taxonomy,
			'field'    => 'slug',
			'terms'    => $terms,
		);
	}
	$query->set( 'tax_query', $tax_query );

	$meta_query = (array) $query->get( 'meta_query' );
	if ( isset( $_GET['min_price'] ) && is_numeric( $_GET['min_price'] ) ) {
		$meta_query[] = array( 'key' => '_price', 'value' => (float) $_GET['min_price'], 'compare' => '>=', 'type' => 'DECIMAL' );
	}
	if ( isset( $_GET['max_price'] ) && is_numeric( $_GET['max_price'] ) ) {
		$meta_query[] = array( 'key' => '_price', 'value' => (float) $_GET['max_price'], 'compare' => '<=', 'type' => 'DECIMAL' );
	}
	$query->set( 'meta_query', $meta_query );
}
add_action( 'pre_get_posts', 'sommerce_scope_category_archive_query', 20 );

/** Remove the generic Archives suffix from producer archive titles. */
function sommerce_producer_archive_title( $title ) {
	$producer_taxonomies = array( 'producator', 'producer', 'brand', 'pa_producator', 'pa_producer', 'pa_brand', 'product_brand' );
	if ( ! is_tax( $producer_taxonomies ) ) {
		return $title;
	}

	$term = get_queried_object();
	$tag  = $term instanceof WP_Term ? get_term_by( 'slug', $term->slug, 'product_tag' ) : false;
	return $tag && ! is_wp_error( $tag ) ? $tag->name : single_term_title( '', false );
}
add_filter( 'woocommerce_page_title', 'sommerce_producer_archive_title' );

/** Remove the legacy Archives label from the browser document title. */
function sommerce_legacy_document_title( $title ) {
	$producer_taxonomies = array( 'producator', 'producer', 'brand', 'pa_producator', 'pa_producer', 'pa_brand', 'product_brand' );
	if ( is_tax( $producer_taxonomies ) ) {
		$term = get_queried_object();
		$tag  = $term instanceof WP_Term ? get_term_by( 'slug', $term->slug, 'product_tag' ) : false;
		$name = $tag && ! is_wp_error( $tag ) ? $tag->name : single_term_title( '', false );
		return $name . ' | ';
	}

	$title = preg_replace( '/\s*Archives\b\s*/i', ' ', $title );
	return trim( preg_replace( '/\s+/', ' ', $title ) );
}
add_filter( 'wp_title', 'sommerce_legacy_document_title' );
add_filter( 'pre_get_document_title', 'sommerce_legacy_document_title' );
add_filter( 'wpseo_title', 'sommerce_legacy_document_title' );

/** Use the matching product-tag name in producer breadcrumbs. */
function sommerce_producer_breadcrumb_links( $links ) {
	$producer_taxonomies = array( 'producator', 'producer', 'brand', 'pa_producator', 'pa_producer', 'pa_brand', 'product_brand' );
	if ( ! is_tax( array_merge( $producer_taxonomies, array( 'product_tag' ) ) ) || empty( $links ) ) {
		return $links;
	}

	$term = get_queried_object();
	$tag  = $term instanceof WP_Term
		? ( 'product_tag' === $term->taxonomy ? $term : get_term_by( 'slug', $term->slug, 'product_tag' ) )
		: false;
	if ( $tag && ! is_wp_error( $tag ) ) {
		$last_link = count( $links ) - 1;
		if ( isset( $links[ $last_link ]['text'] ) ) {
			$links[ $last_link ]['text'] = $tag->name;
		} elseif ( isset( $links[ $last_link ][0] ) ) {
			$links[ $last_link ][0] = $tag->name;
		}
	}
	return $links;
}
add_filter( 'wpseo_breadcrumb_links', 'sommerce_producer_breadcrumb_links' );

/** Fall back to a product tag when a legacy producer URL has no producer term. */
function sommerce_resolve_legacy_producer_request( $query_vars ) {
	if ( is_admin() || empty( $query_vars['producator'] ) ) {
		return $query_vars;
	}

	$slug = sanitize_title( $query_vars['producator'] );
	$tag = get_term_by( 'slug', $slug, 'product_tag' );
	if ( ! $tag ) {
		$tag = get_term_by( 'name', sanitize_text_field( $query_vars['producator'] ), 'product_tag' );
	}
	if ( $tag && ! is_wp_error( $tag ) ) {
		unset( $query_vars['producator'] );
		$query_vars['product_tag'] = $tag->slug;
		$query_vars['post_type']   = 'product';
		return $query_vars;
	}

	if ( ! get_term_by( 'slug', $slug, 'producator' ) ) {
		return $query_vars;
	}
	return $query_vars;
}
add_filter( 'request', 'sommerce_resolve_legacy_producer_request', 20 );

/**
 * Register the React navigation bundle shipped with the theme.
 */
function sommerce_register_react_menu_assets() {
	$manifest_path = get_template_directory() . '/react-menu/dist/.vite/manifest.json';

	if ( ! is_readable( $manifest_path ) ) {
		return false;
	}

	$manifest = json_decode( file_get_contents( $manifest_path ), true );
	$entry = is_array( $manifest ) && isset( $manifest['theme-src/menu/main.jsx'] )
		? $manifest['theme-src/menu/main.jsx']
		: null;

	if ( ! is_array( $entry ) || empty( $entry['file'] ) ) {
		return false;
	}

	$version = wp_get_theme( get_template() )->get( 'Version' );
	$base_url = get_template_directory_uri() . '/react-menu/dist/';

	wp_enqueue_script( 'sommerce-react-menu', $base_url . $entry['file'], array(), $version, true );
	wp_script_add_data( 'sommerce-react-menu', 'type', 'module' );

	foreach ( isset( $entry['css'] ) ? $entry['css'] : array() as $index => $css_file ) {
		$style_handle = 'sommerce-react-menu-' . $index;
		wp_enqueue_style( $style_handle, $base_url . $css_file, array(), $version );

	}

	return true;
}
add_action( 'wp_enqueue_scripts', 'sommerce_register_react_menu_assets', 20 );

/**
 * Preserve the original storefront composition on the static front page.
 */
function sommerce_front_page_layout( $layout ) {
	if ( is_front_page() && 'page' === get_option( 'show_on_front' ) ) {
		return 'sidebar-left';
	}

	return $layout;
}
add_filter( 'yiw_layout_page', 'sommerce_front_page_layout', 100 );

function sommerce_front_page_body_class( $classes ) {
	if ( is_front_page() && 'page' === get_option( 'show_on_front' ) ) {
		$classes[] = 'sommerce-storefront';
	}

	return $classes;
}
add_filter( 'body_class', 'sommerce_front_page_body_class' );

/**
 * Slides managed in WordPress without the LayerSlider plugin.
 */
function sommerce_register_slide_post_type() {
	register_post_type(
		'sommerce_slide',
		array(
			'labels' => array(
				'name'          => __( 'Homepage Slides', 'yiw' ),
				'singular_name' => __( 'Homepage Slide', 'yiw' ),
				'add_new_item'  => __( 'Add Homepage Slide', 'yiw' ),
				'edit_item'     => __( 'Edit Homepage Slide', 'yiw' ),
			),
			'public'       => false,
			'show_ui'      => true,
			'show_in_menu' => true,
			'menu_icon'    => 'dashicons-images-alt2',
			'supports'     => array( 'title', 'editor', 'thumbnail', 'page-attributes' ),
		)
	);
}
add_action( 'init', 'sommerce_register_slide_post_type' );

function sommerce_slide_link_meta_box() {
	add_meta_box( 'sommerce-slide-link', __( 'Slide link', 'yiw' ), 'sommerce_render_slide_link_meta_box', 'sommerce_slide', 'side' );
}
add_action( 'add_meta_boxes', 'sommerce_slide_link_meta_box' );

function sommerce_render_slide_link_meta_box( $post ) {
	wp_nonce_field( 'sommerce_save_slide_link', 'sommerce_slide_link_nonce' );
	printf(
		'<label for="sommerce-slide-url">%1$s</label><input class="widefat" id="sommerce-slide-url" name="sommerce_slide_url" type="url" value="%2$s" placeholder="https://">',
		esc_html__( 'Optional destination URL', 'yiw' ),
		esc_attr( get_post_meta( $post->ID, '_sommerce_slide_url', true ) )
	);
}

function sommerce_save_slide_link( $post_id ) {
	if ( ! isset( $_POST['sommerce_slide_link_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['sommerce_slide_link_nonce'] ) ), 'sommerce_save_slide_link' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	$url = isset( $_POST['sommerce_slide_url'] ) ? esc_url_raw( wp_unslash( $_POST['sommerce_slide_url'] ) ) : '';
	if ( '' === $url ) {
		delete_post_meta( $post_id, '_sommerce_slide_url' );
	} else {
		update_post_meta( $post_id, '_sommerce_slide_url', $url );
	}
}
add_action( 'save_post_sommerce_slide', 'sommerce_save_slide_link' );

/**
 * Return published React slides, with bundled images as first-install fallback.
 */
function sommerce_get_react_slides() {
	$slides = array();
	$posts = get_posts(
		array(
			'post_type'      => 'sommerce_slide',
			'post_status'    => 'publish',
			'posts_per_page' => 20,
			'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'DESC' ),
		)
	);

	foreach ( $posts as $slide ) {
		$image = get_the_post_thumbnail_url( $slide->ID, 'full' );
		if ( ! $image ) {
			continue;
		}
		$thumbnail_id = get_post_thumbnail_id( $slide->ID );
		$slides[] = array(
			'id'          => (int) $slide->ID,
			'image'       => esc_url_raw( $image ),
			'alt'         => wp_strip_all_tags( get_post_meta( $thumbnail_id, '_wp_attachment_image_alt', true ) ),
			'title'       => wp_strip_all_tags( get_the_title( $slide ) ),
			'description' => wp_strip_all_tags( strip_shortcodes( $slide->post_content ) ),
			'url'         => esc_url_raw( get_post_meta( $slide->ID, '_sommerce_slide_url', true ) ),
		);
	}

	if ( empty( $slides ) ) {
		for ( $index = 1; $index <= 5; $index++ ) {
			$filename = sprintf( '%03d.jpg', $index );
			$slides[] = array(
				'id'          => 'fallback-' . $index,
				'image'       => get_template_directory_uri() . '/images/nivo-slider/' . $filename,
				'alt'         => '',
				'title'       => '',
				'description' => '',
				'url'         => '',
			);
		}
	}

	return apply_filters( 'sommerce_react_slider_slides', $slides );
}

function sommerce_render_react_slider() {
	printf(
		'<div class="sommerce-slider-root" data-sommerce-slider-root data-slider-label="%1$s" data-slides="%2$s"></div>',
		esc_attr__( 'Homepage highlights', 'yiw' ),
		esc_attr( wp_json_encode( sommerce_get_react_slides() ) )
	);
}

/**
 * Convert flat WordPress menu items into a tree for the React component.
 */
function sommerce_get_menu_item_image_url( $item ) {
	$attachment_id = 0;

	if ( ! empty( $item->object_id ) && ! empty( $item->type ) ) {
		if ( 'taxonomy' === $item->type ) {
			$attachment_id = (int) get_term_meta( (int) $item->object_id, 'thumbnail_id', true );
		} elseif ( 'post_type' === $item->type ) {
			$attachment_id = (int) get_post_thumbnail_id( (int) $item->object_id );
		}
	}

	if ( ! $attachment_id ) {
		$attachment_id = (int) get_post_meta( (int) $item->ID, '_thumbnail_id', true );
	}

	// Brand marks have many different aspect ratios. Use the original asset so
	// WordPress does not hand React a pre-cropped square thumbnail.
	return $attachment_id ? wp_get_attachment_image_url( $attachment_id, 'full' ) : '';
}

function sommerce_build_menu_tree( $items, $parent_id = 0 ) {
	$tree = array();

	foreach ( $items as $item ) {
		if ( (int) $item->menu_item_parent !== (int) $parent_id ) {
			continue;
		}

		$classes = isset( $item->classes ) && is_array( $item->classes ) ? $item->classes : array();
		$tree[] = array(
			'id'       => (int) $item->ID,
			'label'    => wp_strip_all_tags( $item->title ),
			'url'      => esc_url_raw( $item->url ),
			'image'    => esc_url_raw( sommerce_get_menu_item_image_url( $item ) ),
			'current'  => in_array( 'current-menu-item', $classes, true ) || in_array( 'current_page_item', $classes, true ),
			'children' => sommerce_build_menu_tree( $items, $item->ID ),
		);
	}

	return $tree;
}

/**
 * Return the assigned Navigation menu, falling back to published pages.
 */
function sommerce_get_react_menu_items() {
	$locations = get_nav_menu_locations();
	$items = array();

	if ( ! empty( $locations['nav'] ) ) {
		$items = wp_get_nav_menu_items( $locations['nav'] );
		$items = is_array( $items ) ? $items : array();

		if ( function_exists( '_wp_menu_item_classes_by_context' ) ) {
			_wp_menu_item_classes_by_context( $items );
		}
	} else {
		foreach ( get_pages( array( 'sort_column' => 'menu_order,post_title' ) ) as $page ) {
			$item = new stdClass();
			$item->ID = $page->ID;
			$item->menu_item_parent = $page->post_parent;
			$item->title = $page->post_title;
			$item->url = get_permalink( $page );
			$item->classes = is_page( $page->ID ) ? array( 'current_page_item' ) : array();
			$items[] = $item;
		}
	}

	return sommerce_build_menu_tree( $items );
}

/**
 * Build the data consumed by the complete React header.
 */
function sommerce_is_showroom_page() {
	if ( ! is_page() ) {
		return false;
	}

	if ( is_page( 'showroom' ) ) {
		return true;
	}

	$showroom_page = get_page_by_path( 'showroom' );
	return $showroom_page && in_array( (int) $showroom_page->ID, get_post_ancestors( get_queried_object_id() ), true );
}

function sommerce_render_showroom_gallery( $output, $attr, $instance ) {
	if ( ! sommerce_is_showroom_page() ) {
		return $output;
	}

	$gallery_post_id = ! empty( $attr['id'] ) ? absint( $attr['id'] ) : get_queried_object_id();
	$include = isset( $attr['include'] ) ? $attr['include'] : ( isset( $attr['ids'] ) ? $attr['ids'] : '' );
	$image_ids = array();
	if ( is_string( $include ) && '' !== trim( $include ) ) {
		$image_ids = array_filter( array_map( 'absint', explode( ',', $include ) ) );
	} else {
		$image_ids = get_posts( array(
			'post_parent'    => $gallery_post_id,
			'post_type'      => 'attachment',
			'post_mime_type' => 'image',
			'posts_per_page' => -1,
			'orderby'        => 'menu_order ID',
			'order'          => 'ASC',
			'fields'         => 'ids',
		) );
	}

	if ( ! empty( $attr['exclude'] ) ) {
		$excluded_ids = array_map( 'absint', explode( ',', (string) $attr['exclude'] ) );
		$image_ids = array_values( array_diff( $image_ids, $excluded_ids ) );
	}

	$images = array();
	$size = ! empty( $attr['size'] ) ? sanitize_key( $attr['size'] ) : 'thumbnail';
	foreach ( $image_ids as $image_id ) {
		$full_image = wp_get_attachment_image_src( $image_id, 'full' );
		if ( ! $full_image ) {
			continue;
		}

		$thumbnail = wp_get_attachment_image_src( $image_id, $size );
		$images[] = array(
			'src'       => $full_image[0],
			'thumbnail' => $thumbnail ? $thumbnail[0] : $full_image[0],
			'alt'       => get_post_meta( $image_id, '_wp_attachment_image_alt', true ),
		);
	}

	if ( empty( $images ) ) {
		return $output;
	}

	$gallery_data = array(
		'title'         => get_the_title( get_queried_object_id() ),
		'images'        => $images,
		'thumbnailOnly' => true,
	);

	return '<div class="jackfi-showroom-gallery" data-sommerce-product-gallery-root data-sommerce-product-gallery="' . esc_attr( wp_json_encode( $gallery_data ) ) . '"></div>';
}
add_filter( 'post_gallery', 'sommerce_render_showroom_gallery', 10, 3 );

function sommerce_get_react_header_data() {
	$account_url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : wp_login_url();
	$utility_items = array(
		array(
			'label' => is_user_logged_in() ? __( 'Logout', 'yiw' ) : __( 'Login / Register', 'yiw' ),
			'url'   => is_user_logged_in() ? wp_logout_url( home_url( '/' ) ) : ( $account_url ? $account_url : wp_login_url() ),
			'icon'  => 'lock',
		),
	);

	$locations = get_nav_menu_locations();
	$linksbar_items = array();
	if ( ! empty( $locations['linksbar'] ) ) {
		$links = wp_get_nav_menu_items( $locations['linksbar'] );
		foreach ( is_array( $links ) ? $links : array() as $link ) {
			$linksbar_item = array(
				'label' => wp_strip_all_tags( $link->title ),
				'url'   => esc_url_raw( $link->url ),
				'icon'  => false !== stripos( $link->title, 'contact' ) ? 'contact' : '',
			);
			$utility_items[] = $linksbar_item;
			$linksbar_items[] = $linksbar_item;
		}
	} else {
		$linksbar_items = array(
			array( 'label' => __( 'Showroom', 'yiw' ), 'url' => home_url( '/showroom/' ), 'icon' => '' ),
			array( 'label' => __( 'Contact', 'yiw' ), 'url' => home_url( '/contact/' ), 'icon' => 'contact' ),
			array( 'label' => __( 'Cum Cumpar', 'yiw' ), 'url' => home_url( '/cum-cumpar/' ), 'icon' => '' ),
		);
		$utility_items = array_merge( $utility_items, $linksbar_items );
	}
	$menu_items = array_merge( sommerce_get_react_menu_items(), $linksbar_items );

	$logo_url = '';
	if ( yiw_get_option( 'show_image_logo' ) ) {
		ob_start();
		yiw_logo();
		$logo_url = trim( ob_get_clean() );
	}

	$cart = null;
	if ( function_exists( 'WC' ) && WC()->cart ) {
		$cart = array(
			'count' => (int) WC()->cart->get_cart_contents_count(),
			'total' => wp_strip_all_tags( WC()->cart->get_cart_total() ),
			'url'   => function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : home_url( '/cart/' ),
		);
	}

	return array(
		'siteName'     => get_bloginfo( 'name' ),
		'description'  => yiw_get_option( 'show_description_logo' ) ? get_bloginfo( 'description' ) : '',
		'homeUrl'      => home_url( '/' ),
		'logoUrl'      => esc_url_raw( $logo_url ),
		'utilityItems' => $utility_items,
		'searchAction' => home_url( '/' ),
		'cart'         => $cart,
		'menuItems'    => sommerce_get_react_menu_items(),
		'mobileMenuItems' => $menu_items,
	);
}

function sommerce_render_react_header() {
	printf(
		'<div data-sommerce-header-root data-header="%s"></div>',
		esc_attr( wp_json_encode( sommerce_get_react_header_data() ) )
	);
}

/*-----------------------------------------------------------------------------------*/
/* End Theme Load Functions - You can add custom functions below */
/*-----------------------------------------------------------------------------------*/         


add_filter('woocommerce_get_catalog_ordering_args', 'custom_woocommerce_get_catalog_ordering_args');

function custom_woocommerce_get_catalog_ordering_args( $args ) {
	if (isset($_SESSION['orderby'])) {
		switch ($_SESSION['orderby']) :
			case 'date_asc' :
				$args['orderby'] = 'date';
				$args['order'] = 'asc';
				$args['meta_key'] = '';
			break;
			case 'price_desc' :
				$args['orderby'] = 'meta_value_num';
				$args['order'] = 'desc';
				$args['meta_key'] = '_price';
			break;
			case 'title_desc' :
				$args['orderby'] = 'title';
				$args['order'] = 'desc';
				$args['meta_key'] = '';
			break;
		endswitch;
	}
	return $args;
}



add_filter('woo_title', 'woocommerce_shop_page_title');

function woocommerce_shop_page_title( $title ) {
	if ( is_post_type_archive('product') ) {
		$title = get_post_meta(woocommerce_get_page_id('shop'), 'seo_title', true);
	}
	return $title;
}
add_filter('loop_shop_per_page', static function ($cols) { return 200; });

add_filter( 'yiw_show_related_products', '__return_false' );

//if ( yiw_get_option( 'shop_title_position' ) == 'below-thumb' ) add_action( 'woocommerce_after_shop_loop_item_title', 'woocommerce_template_single_excerpt', 0, 10);

function has_product_tag( $product_tag, $_post = null ) {
	if ( empty( $product_tag ) )
		return false;

	if ( $_post )
		$_post = get_post( $_post );
	else
		$_post =& $GLOBALS['post'];

	if ( !$_post )
		return false;

	$r = is_object_in_term( $_post->ID, 'product_tag', $product_tag );

	if ( is_wp_error( $r ) )
		return false;

	return $r;
}
function has_product_cat( $product_cat, $_post = null ) {
	if ( empty( $product_cat ) )
		return false;

	if ( $_post )
		$_post = get_post( $_post );
	else
		$_post =& $GLOBALS['post'];

	if ( !$_post )
		return false;

	$r = is_object_in_term( $_post->ID, 'product_cat', $product_cat );

	if ( is_wp_error( $r ) )
		return false;

	return $r;
}

function yiw_add_scripts_footer() {
        // scripts    
        wp_enqueue_script( 'jquery-prettyPhoto' );
        wp_enqueue_script( 'jquery-tipsy' );  
        wp_enqueue_script( 'jquery-tweetable' );           
       wp_enqueue_script( 'jquery-nivo' );       
   wp_enqueue_script( 'jquery-cycle' );   
        wp_enqueue_script( 'jquery-easing' );
}
add_action( 'wp_footer', 'yiw_add_scripts_footer' );

/**
 * Add the field to the checkout
 **/
add_action('woocommerce_after_order_notes', 'my_custom_checkout_field');
 
function my_custom_checkout_field( $checkout ) {
 
    echo '<div id="my_custom_checkout_field"><h3>'.__('').'</h3>';
 
    woocommerce_form_field( 'my_field_name', array(
        'type'          => 'text',
        'class'         => array('developer_name-class form-row form-row-first'),
        'label'         => __('CNP/CUI *'),
        'placeholder'       => __('CNP/CUI'),
		'required'      => true,
        ), $checkout->get_value( 'my_field_name' ));
 
    echo '</div>';
 
}

/**
 * Process the checkout
 **/
add_action('woocommerce_checkout_process', 'my_custom_checkout_field_process');
 
function my_custom_checkout_field_process() {
    global $woocommerce;
 
    // Check if set, if its not set add an error.
    if (!$_POST['my_field_name'])
         wc_add_notice( __( 'Va rugam sa introduceti CNP/CUI.' ), 'error' );
}

/**
 * Update the order meta with field value
 **/
add_action('woocommerce_checkout_update_order_meta', 'my_custom_checkout_field_update_order_meta');
 
function my_custom_checkout_field_update_order_meta( $order_id ) {
    if ($_POST['my_field_name']) update_post_meta( $order_id, 'CNP/CUI', esc_attr($_POST['my_field_name']));
}
remove_action( 'woocommerce_product_tab_panels', 'woocommerce_related_products_panel', 1 );
remove_action( 'woocommerce_product_tabs', 'yiw_related_products_tab', 1 );

/**
 * Rename the product description tab to better match its technical content.
 *
 * @param array $tabs WooCommerce product tabs.
 * @return array
 */
function sommerce_rename_product_description_tab( $tabs ) {
	if ( isset( $tabs['description'] ) ) {
		$tabs['description']['title'] = __( 'Specificații tehnice', 'woocommerce' );
	}

	return $tabs;
}
add_filter( 'woocommerce_product_tabs', 'sommerce_rename_product_description_tab', 98 );

function jptweak_remove_share() {
    remove_filter( 'the_content', 'sharing_display',19 );
    remove_filter( 'the_excerpt', 'sharing_display',19 );
    if ( class_exists( 'Jetpack_Likes' ) ) {
        remove_filter( 'the_content', array( Jetpack_Likes::init(), 'post_likes' ), 30, 1 );
    }
}
 
add_action( 'loop_start', 'jptweak_remove_share' );
remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_excerpt', 20 );
remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_add_to_cart', 30 );
remove_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_meta', 40 );

add_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_add_to_cart', 20 );
add_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_meta', 30 );
add_action( 'woocommerce_single_product_summary', 'woocommerce_template_single_excerpt', 40 );

 add_action('woocommerce_after_shop_loop_item_title', 'my_print_stars' );


function my_print_stars(){
    global $wpdb;
    global $post;
    $count = $wpdb->get_var("
    SELECT COUNT(meta_value) FROM $wpdb->commentmeta
    LEFT JOIN $wpdb->comments ON $wpdb->commentmeta.comment_id = $wpdb->comments.comment_ID
    WHERE meta_key = 'rating'
    AND comment_post_ID = $post->ID
    AND comment_approved = '1'
    AND meta_value > 0
");

$rating = $wpdb->get_var("
    SELECT SUM(meta_value) FROM $wpdb->commentmeta
    LEFT JOIN $wpdb->comments ON $wpdb->commentmeta.comment_id = $wpdb->comments.comment_ID
    WHERE meta_key = 'rating'
    AND comment_post_ID = $post->ID
    AND comment_approved = '1'
");

if ( $count > 0 ) {

    $average = number_format($rating / $count, 2);

    echo '<div class="starwrapper" itemprop="aggregateRating" itemscope itemtype="http://schema.org/AggregateRating">';

    echo '<span class="star-rating" title="'.sprintf(__('Rated %s out of 5', 'woocommerce'), $average).'"><span style="width:'.($average*16).'px"><span itemprop="ratingValue" class="rating">'.$average.'</span> </span></span>';

    echo '<span class="rating-count">(' . intval( $count ) . ')</span>';

    echo '</div>';
    }

}
?>
