<?php
/**
 * Header utility navigation.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$account_url = function_exists( 'wc_get_page_permalink' )
	? wc_get_page_permalink( 'myaccount' )
	: wp_login_url();

if ( empty( $account_url ) ) {
	$account_url = wp_login_url();
}
?>
<ul id="linksbar" class="group">
	<li class="icon lock account-link">
		<?php if ( is_user_logged_in() ) : ?>
			<a href="<?php echo esc_url( wp_logout_url( home_url( '/' ) ) ); ?>"><?php esc_html_e( 'Logout', 'yiw' ); ?></a>
		<?php else : ?>
			<a href="<?php echo esc_url( $account_url ); ?>"><?php esc_html_e( 'Login', 'yiw' ); ?> <span>/</span> <?php esc_html_e( 'Register', 'yiw' ); ?></a>
		<?php endif; ?>
	</li>

	<?php if ( has_nav_menu( 'linksbar' ) ) : ?>
		<?php
		wp_nav_menu(
			array(
				'theme_location' => 'linksbar',
				'container'      => false,
				'items_wrap'     => '%3$s',
				'depth'          => 1,
				'fallback_cb'    => false,
			)
		);
		?>
	<?php else : ?>
		<li><a href="<?php echo esc_url( home_url( '/showroom/' ) ); ?>"><?php esc_html_e( 'Showroom', 'yiw' ); ?></a></li>
		<li class="icon pencil"><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"><?php esc_html_e( 'Contact', 'yiw' ); ?></a></li>
		<li><a href="<?php echo esc_url( home_url( '/cum-cumpar/' ) ); ?>"><?php esc_html_e( 'Cum Cumpar', 'yiw' ); ?></a></li>
	<?php endif; ?>
</ul>
