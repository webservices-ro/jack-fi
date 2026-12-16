			        </div>
			        <!-- END PRIMARY SECTION -->
			        
			        <?php
$show_newsletter = (bool) yiw_get_option( 'newsletter_form_show' );
$show_footer = (bool) yiw_get_option( 'show_footer' );
$footer_layout = yiw_get_option( 'footer_layout' );
$copyright_type = yiw_get_option( 'copyright_type' );

$newsletter_html = '';
if ( $show_newsletter ) {
	$attrs = array();
	foreach ( array( 'title', 'description', 'action', 'name', 'email' ) as $key ) {
		$attrs[] = ' ' . $key . '="' . esc_attr( yiw_get_option( 'newsletter_form_' . $key ) ) . '"';
	}
	foreach ( array( 'name' => 'name_label', 'email' => 'email_label', 'submit' => 'submit', 'hidden_fields' => 'hidden_fields' ) as $option => $attribute ) {
		$attrs[] = ' ' . $attribute . '="' . esc_attr( yiw_get_option( 'newsletter_form_label_' . $option ) ) . '"';
	}
	$attrs[] = ' method="' . esc_attr( yiw_get_option( 'newsletter_form_method' ) ) . '"';
	$newsletter_html = do_shortcode( '[newsletter_form' . implode( '', $attrs ) . ']' );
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
if ( 'two-columns' === $copyright_type ) {
	echo '<p class="left">';
	yiw_convertTags( do_shortcode( stripslashes( yiw_get_option( 'copyright_text_left', 'Copyright <a href="%site_url%"><strong>%name_site%</strong></a> 2010' ) ) ) );
	echo '</p><p class="right">';
	yiw_convertTags( do_shortcode( stripslashes( yiw_get_option( 'copyright_text_right', 'Powered by <a href="http://www.yourinspirationweb.com/en"><strong>Your Inspiration Web</strong></a>' ) ) ) );
	echo '</p>';
} elseif ( 'centered' === $copyright_type ) {
	wp_nav_menu( array( 'theme_location' => 'footer-nav', 'container' => false, 'menu_id' => 'footer-nav', 'fallback_cb' => '', 'depth' => 1 ) );
	echo '<p class="center">';
	yiw_convertTags( do_shortcode( stripslashes( yiw_get_option( 'copyright_text_centered' ) ) ) );
	echo '</p>';
}
$copyright_html = ob_get_clean();

$footer_data = array(
	'showNewsletter'    => $show_newsletter,
	'newsletterHtml'    => $newsletter_html,
	'showFooter'        => $show_footer,
	'footerClass'       => 'footer-' . $footer_layout . ' columns-' . yiw_get_option( 'footer_columns' ),
	'footerMainHtml'    => $footer_main_html,
	'footerSidebarHtml' => $footer_sidebar_html,
	'copyrightClass'    => $copyright_type,
	'copyrightHtml'     => $copyright_html,
);
			        ?>
			        <div data-sommerce-footer-root data-footer="<?php echo esc_attr( wp_json_encode( $footer_data ) ); ?>"></div>
		    
				</div>     
			    <!-- END BG WRAPPER --> 	      
		    
			</div>     
		    <!-- END WRAPPER --> 	 	      
		    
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
