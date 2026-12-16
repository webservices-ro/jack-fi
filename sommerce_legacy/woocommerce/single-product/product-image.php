<?php
/**
 * Single Product Image
 *
 * @author        WooThemes
 * @package       WooCommerce/Templates
 * @version       2.0.14
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
} // Exit if accessed directly

global $post, $woocommerce, $product;

$gallery_images = array();
$image_ids      = array();
$featured_id    = get_post_thumbnail_id( $post->ID );

if ( $featured_id ) {
	$image_ids[] = $featured_id;
}

if ( is_object( $product ) ) {
	$gallery_ids = method_exists( $product, 'get_gallery_image_ids' )
		? $product->get_gallery_image_ids()
		: ( method_exists( $product, 'get_gallery_attachment_ids' ) ? $product->get_gallery_attachment_ids() : array() );
	$image_ids  = array_merge( $image_ids, (array) $gallery_ids );
}

foreach ( array_unique( array_filter( $image_ids ) ) as $image_id ) {
	$image_url = wp_get_attachment_image_url( $image_id, 'full' );
	if ( ! $image_url ) {
		continue;
	}
	$gallery_images[] = array(
		'src' => esc_url_raw( $image_url ),
		'alt' => sanitize_text_field( get_post_meta( $image_id, '_wp_attachment_image_alt', true ) ?: get_the_title( $post->ID ) ),
	);
}

if ( empty( $gallery_images ) ) {
	$gallery_images[] = array(
		'src' => esc_url_raw( woocommerce_placeholder_img_src() ),
		'alt' => sanitize_text_field( get_the_title( $post->ID ) ),
	);
}

?>
<div class="images">
<?php if((!has_product_tag('Panasonic'))&&(!has_product_tag('Marantz'))&&(!has_product_tag('Mark Levinson'))&&(!has_product_tag('Revel'))&&(!has_product_tag('Denon'))&&(!has_product_tag('Audiobyte'))&&(!has_product_tag('Yamaha'))) : ?>
<?php if (get_field('importatorexclusiv') == true) { ?>
	<span class="importatorexclusiv">IMPORTATOR EXCLUSIV</span>
<?php }
else echo ""; ?>
<?php endif; ?>

	<div class="jackfi-product-gallery-root" data-sommerce-product-gallery-root data-sommerce-product-gallery="<?php echo esc_attr( wp_json_encode( array(
		'title'  => sanitize_text_field( get_the_title( $post->ID ) ),
		'images' => $gallery_images,
	) ) ); ?>"></div>

</div>
