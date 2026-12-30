			        </div>
			        <!-- END PRIMARY SECTION -->
			        
			        <?php
$show_newsletter = (bool) yiw_get_option( 'newsletter_form_show' );
$show_footer = (bool) yiw_get_option( 'show_footer' );
$footer_layout = yiw_get_option( 'footer_layout' );
$copyright_type = yiw_get_option( 'copyright_type' );

$newsletter_form = null;
if ( $show_newsletter ) {
	$newsletter_method = strtolower( (string) yiw_get_option( 'newsletter_form_method', 'post' ) );
	if ( ! in_array( $newsletter_method, array( 'get', 'post' ), true ) ) {
		$newsletter_method = 'post';
	}

	$parsed_hidden_fields = array();
	parse_str( (string) yiw_get_option( 'newsletter_form_label_hidden_fields' ), $parsed_hidden_fields );
	$newsletter_hidden_fields = array();
	foreach ( $parsed_hidden_fields as $name => $value ) {
		if ( ! is_scalar( $value ) ) {
			continue;
		}

		$field_name = sanitize_text_field( (string) $name );
		if ( '' === $field_name ) {
			continue;
		}

		$newsletter_hidden_fields[] = array(
			'name'  => $field_name,
			'value' => sanitize_text_field( (string) $value ),
		);
	}

	$newsletter_form = array(
		'action'          => esc_url_raw( (string) yiw_get_option( 'newsletter_form_action' ) ),
		'method'          => $newsletter_method,
		'emailFieldName'  => strtoupper( sanitize_text_field( (string) yiw_get_option( 'newsletter_form_email', 'EMAIL' ) ) ),
		'hiddenFields'    => $newsletter_hidden_fields,
	);
}

ob_start();
if ( $show_footer ) {
	dynamic_sidebar( 'Footer Main' );
}
$footer_main_html = ob_get_clean();

ob_start();
if ( $show_footer && 'no-sidebar' !== $footer_layout ) {
	dynamic_sidebar( 'Footer Sidebar' );
}
$footer_sidebar_html = ob_get_clean();

ob_start();
if ( $show_footer ) {
	dynamic_sidebar( 'Footer Hours' );
}
$footer_hours_html = ob_get_clean();

ob_start();
wp_nav_menu(
	array(
		'theme_location' => 'footer-nav',
		'container'      => false,
		'menu_id'       => 'footer-nav',
		'fallback_cb'   => '',
		'depth'         => 1,
	)
);
$footer_menu_html = ob_get_clean();

$social_links = array();
$social_links[] = array( 'label' => sanitize_text_field( yiw_get_option( 'footer_social_1_label', 'YouTube' ) ), 'url' => esc_url_raw( yiw_get_option( 'footer_social_1_url', 'https://www.youtube.com/@jackfi' ) ) );
$social_links[] = array( 'label' => sanitize_text_field( yiw_get_option( 'footer_social_2_label', 'Facebook' ) ), 'url' => esc_url_raw( yiw_get_option( 'footer_social_2_url', 'https://www.facebook.com/jackfi.ro' ) ) );
$locations = get_nav_menu_locations();
if ( ! empty( $locations['social-nav'] ) ) {
	$menu_items = wp_get_nav_menu_items( $locations['social-nav'] );
	foreach ( is_array( $menu_items ) ? $menu_items : array() as $menu_item ) {
		$social_links[] = array(
			'label' => wp_strip_all_tags( $menu_item->title ),
			'url'   => esc_url_raw( $menu_item->url ),
		);
	}
}

ob_start();

if ( 'two-columns' === $copyright_type ) {
	echo '<p class="left">';
	yiw_convertTags( do_shortcode( stripslashes( yiw_get_option( 'copyright_text_left', 'Copyright <a href="%site_url%"><strong>%name_site%</strong></a> 2010' ) ) ) );
	echo '</p><p class="right">';
	yiw_convertTags( do_shortcode( stripslashes( yiw_get_option( 'copyright_text_right', 'Powered by <a href="http://www.yourinspirationweb.com/en"><strong>Your Inspiration Web</strong></a>' ) ) ) );
	echo '</p>';
} elseif ( 'centered' === $copyright_type ) {
	echo '<p class="center">';
	yiw_convertTags( do_shortcode( stripslashes( yiw_get_option( 'copyright_text_centered' ) ) ) );
	echo '</p>';
}
$copyright_html = ob_get_clean();

$footer_data = array(
	'showNewsletter'    => $show_newsletter,
	'newsletterForm'    => $newsletter_form,
	'showFooter'        => $show_footer,
	'footerClass'       => 'footer-' . $footer_layout . ' columns-' . yiw_get_option( 'footer_columns' ),
	'footerMainHtml'    => $footer_main_html,
	'footerSidebarHtml' => $footer_sidebar_html,
	'footerMenuHtml'    => $footer_menu_html,
	'footerHoursHtml'   => $footer_hours_html,
	'socialLinks'       => array_slice( $social_links, 0, 2 ),
	'copyrightClass'    => $copyright_type,
	'copyrightHtml'     => $copyright_html,
);
			        ?>
				</div>     
			    <!-- END BG WRAPPER --> 	      
		    
			</div>     
		    <!-- END WRAPPER --> 	 	      
		    
			        <div data-sommerce-footer-root data-footer="<?php echo esc_attr( wp_json_encode( $footer_data ) ); ?>"></div>

		</div>     
	    <!-- END LIGHT WRAPPER --> 
	
		<script type="text/javascript">
	        jQuery(document).ready(function($){
	            $("a[data-rel^='prettyPhoto']").prettyPhoto({
	                theme: '<?php echo yiw_get_option('portfolio_skin_lightbox') ?>',
	                hook: 'data-rel',
	                allow_expand: true,
	                show_title: true,
	                social_tools: false
	            });
	        });
	    </script>         
	    
		<?php wp_footer() ?>  
	</body>
</html>
