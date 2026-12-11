<?php
/**
 * Single Product Price, including microdata for SEO
 *
 * @author        WooThemes
 * @package       WooCommerce/Templates
 * @version       1.6.4
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
} // Exit if accessed directly

global $post, $product;
?>
<div itemprop="offers" itemscope itemtype="http://schema.org/Offer">

	<div class="culoarez"><div align="center"><p class="price"><?php echo $product->get_price_html(); ?><meta itemprop="price" content="<?php echo esc_attr( $product->get_price() ); ?>" /><meta itemprop="priceCurrency" content="<?php echo esc_attr( get_woocommerce_currency() ); ?>" /><?php if ( function_exists( 'the_field' ) ) { the_field( 'unitate' ); } ?></p></div></div>
<?php if(!is_product_tag('VTL') && (!has_product_tag('HotDeal')) && (!has_product_tag('black friday'))) : ?>
 <?php if ( function_exists( 'get_field' ) && get_field( 'rate' ) == true ) { ?>
<div class="culoarez"><div align="center"><p class="culoare"><?php echo "Sau ";?><strong><?php echo esc_html( $product->get_price() / 8 ); ?></strong><?php echo " lei / luna in 8 rate "; ?><?php if ( function_exists( 'AnythingPopup' ) ) { AnythingPopup( "2" ); } ?></p></div></div>
<?php } 
else echo ""; ?>
<?php endif; ?>
<?php $garant = function_exists( 'get_field' ) ? get_field( 'garantie' ) : ''; ?>
<div class="culoarez"><div align="center"><p class="culoare"><?php echo esc_html( "Garantie " . $garant . " luni " ); ?><?php if ( function_exists( 'AnythingPopup' ) ) { AnythingPopup( "3" ); } ?></p></div></div> 

        <div class="culoarey"><div align="right"><?php echo "* Preţul conţine TVA şi taxa timbru verde"; ?></div></div>
<?php if(has_product_tag('HotDeal')) { ?><div class="culoarey"><div align="right"><font color=red>* Promotie in limita stocului disponibil</font></div></div><?php } ?>
     <link itemprop="availability" href="http://schema.org/<?php echo $product->is_in_stock() ? 'InStock' : 'OutOfStock'; ?>" />

</div>
