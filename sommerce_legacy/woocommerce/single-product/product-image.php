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

		<a itemprop="image" href="<?php echo esc_url( wp_get_attachment_url( get_post_thumbnail_id() ) ); ?>" class="zoom" rel="prettyPhoto[product-gallery]" data-rel="prettyPhoto[product-gallery]" title="<?php echo esc_attr( get_the_title( get_post_thumbnail_id() ) ); ?>">
<?php if ( has_post_thumbnail() ) : ?>
<?php echo get_the_post_thumbnail( $post->ID, apply_filters( 'single_product_large_thumbnail_size', 'shop_single' ) ) ?></a>

	<?php else : ?>
	
		<img src="<?php echo woocommerce_placeholder_img_src(); ?>" alt="Placeholder" />
	
	
	<?php endif; ?>

	<?php do_action('woocommerce_product_thumbnails'); ?>

</div>
