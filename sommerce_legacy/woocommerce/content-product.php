<?php
/**
 * The template for displaying product content within loops
 *
 * This template can be overridden by copying it to yourtheme/woocommerce/content-product.php.
 *
 * HOWEVER, on occasion WooCommerce will need to update template files and you
 * (the theme developer) will need to copy the new files to your theme to
 * maintain compatibility. We try to do this as little as possible, but it does
 * happen. When this occurs the version of the template file will be bumped and
 * the readme will list any important changes.
 *
 * @see     https://docs.woothemes.com/document/template-structure/
 * @author  WooThemes
 * @package WooCommerce/Templates
 * @version 2.6.1
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

global $product;

// Ensure visibility
if ( empty( $product ) || ! $product->is_visible() ) {
	return;
}
?>
<li <?php post_class( ); ?>>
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
