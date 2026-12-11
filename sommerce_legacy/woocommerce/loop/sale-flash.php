<?php
/**
 * Product Loop Sale Flash
 * @version 1.6.4
 */

if ( ! defined( 'ABSPATH' ) ) exit; // Exit if accessed directly

global $post, $product;
$product_id = is_object( $product ) && is_callable( array( $product, 'get_id' ) ) ? $product->get_id() : $post->ID;
$saleflashdisc = function_exists( 'get_field' ) ? get_field( 'procentdiscount', $product_id ) : '';
$regular_price = get_post_meta( $product_id, '_regular_price', true );
$regular_price_var = get_post_meta( $product_id, '_min_variation_price', true );?>

<?php if( $product->is_on_sale() && ( !empty( $regular_price ) || !empty( $regular_price_var ) ) && (!empty($saleflashdisc))) : ?>
	<span class="onsale1"><?php echo esc_html( $saleflashdisc ); ?></span>
<?php endif; ?>







