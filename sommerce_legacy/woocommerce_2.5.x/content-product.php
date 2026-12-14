<?php
/**
 * The template for displaying product content within loops
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/content-product.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you (the theme developer).
 * will need to copy the new files to your theme to maintain compatibility. We try to do this.
 * as little as possible, but it does happen. When this occurs the version of the template file will.
 * be bumped and the readme will list any important changes.
 *
 * @see     http://docs.woothemes.com/document/template-structure/
 * @author  WooThemes
 * @package WooCommerce/Templates
 * @version 2.5.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

global $product, $woocommerce_loop;

// Store loop count we're currently on
if ( empty( $woocommerce_loop['loop'] ) ) {
	$woocommerce_loop['loop'] = 0;
}

// Store column count for displaying the grid
if ( empty( $woocommerce_loop['columns'] ) ) {
	$woocommerce_loop['columns'] = apply_filters( 'loop_shop_columns', 4 );
}

// Ensure visibility
if ( ! $product || ! $product->is_visible() ) {
	return;
}

// Increase loop count
$woocommerce_loop['loop']++;

// Extra post classes
$classes = array();
if ( 0 === ( $woocommerce_loop['loop'] - 1 ) % $woocommerce_loop['columns'] || 1 === $woocommerce_loop['columns'] ) {
	$classes[] = 'first';
}
if ( 0 === $woocommerce_loop['loop'] % $woocommerce_loop['columns'] ) {
	$classes[] = 'last';
}

if (   yiw_get_option( 'shop_border_thumbnail' ) )        { $classes[] = 'border'; }
if (   yiw_get_option( 'shop_shadow_thumbnail' ) )        { $classes[] = 'shadow'; }
if ( ! yiw_get_option( 'shop_show_price' ) )              { $classes[] = 'hide-price'; }
if ( ! yiw_get_option( 'shop_show_button_details' ) )     { $classes[] = 'hide-details-button'; }
if ( ! yiw_get_option( 'shop_show_button_add_to_cart' ) ) { $classes[] = 'hide-add-to-cart-button'; }

?>
<li <?php post_class( $classes ); ?>>
    <div class="jackfi-product-card-root" data-sommerce-product-card-root data-sommerce-product-card="<?php echo esc_attr( wp_json_encode( array(
        'title' => get_the_title(),
        'url' => get_permalink(),
        'image' => get_the_post_thumbnail_url( $product->get_id(), 'woocommerce_thumbnail' ),
        'imageAlt' => get_the_title(),
        'price' => wp_strip_all_tags( $product->get_price_html() ),
        'priceHtml' => wp_kses_post( $product->get_price_html() ),
        'rating' => (float) ( $product->get_average_rating() ?: get_post_meta( $product->get_id(), '_wc_average_rating', true ) ),
        'ratingCount' => max( (int) get_comments_number( $product->get_id() ), (int) get_post_meta( $product->get_id(), '_wc_review_count', true ) ),
        'ratingHtml' => function_exists( 'wc_get_rating_html' ) ? wc_get_rating_html( (float) $product->get_average_rating(), (int) $product->get_rating_count() ) : '',
        'detailsUrl' => get_permalink(),
        'optionsUrl' => $product->is_type( 'variable' ) ? get_permalink() : $product->add_to_cart_url(),
        'optionsLabel' => $product->is_type( 'variable' ) ? 'Opțiuni' : 'Adaugă în coș',
    ) ) ); ?>"></div>
</li>
