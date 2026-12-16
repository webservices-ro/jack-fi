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

?>
<div class="images">
<?php if((!has_product_tag('Panasonic'))&&(!has_product_tag('Marantz'))&&(!has_product_tag('Mark Levinson'))&&(!has_product_tag('Revel'))&&(!has_product_tag('Denon'))&&(!has_product_tag('Audiobyte'))&&(!has_product_tag('Yamaha'))) : ?>
<?php if (get_field('importatorexclusiv') == true) { ?>
	<span class="importatorexclusiv">IMPORTATOR EXCLUSIV</span>
<?php }
else echo ""; ?>
<?php endif; ?>

<?php
$gallery_images = array();
if ( has_post_thumbnail() ) {
    $image_id = get_post_thumbnail_id();
    $gallery_images[] = array( 'src' => esc_url_raw( wp_get_attachment_url( $image_id ) ), 'alt' => get_post_meta( $image_id, '_wp_attachment_image_alt', true ) );
}
foreach ( $product->get_gallery_attachment_ids() as $image_id ) {
    $src = wp_get_attachment_url( $image_id );
    if ( $src ) $gallery_images[] = array( 'src' => esc_url_raw( $src ), 'alt' => get_post_meta( $image_id, '_wp_attachment_image_alt', true ) );
}
if ( empty( $gallery_images ) ) $gallery_images[] = array( 'src' => esc_url_raw( woocommerce_placeholder_img_src() ), 'alt' => 'Placeholder' );
?>
	<div data-sommerce-product-gallery-root data-sommerce-product-gallery="<?php echo esc_attr( wp_json_encode( array( 'title' => get_the_title( $post->ID ), 'images' => $gallery_images ) ) ); ?>"></div>

</div>
