            <?php wp_reset_query();           
				
			    $post_id = isset( $post->ID ) ? $post->ID : 0;
            
            if( yiw_layout_page() != 'sidebar-no' ) : ?>  
		
				<div id="sidebar" class="group">
					<?php 
                        do_action( 'yiw_before_sidebar' );
                        do_action( 'yiw_before_sidebar_' . yiw_get_current_pagename() );
					
						if ( is_front_page() || is_page_template( 'home.php' ) ) {
							$selected_sidebar = get_post_meta( $post_id, '_sidebar_choose_page', true );
							$sidebar = $selected_sidebar ? $selected_sidebar : 'Home Sidebar';
						}
                        else if ( is_home() )
                           $sidebar = 'Blog Sidebar';
                        else
                           $sidebar = get_post_meta( $post_id, '_sidebar_choose_page', true );
                        
						$sidebar_rendered = function_exists( 'dynamic_sidebar' ) && dynamic_sidebar( $sidebar );

						if ( ! $sidebar_rendered ) {
							if ( is_front_page() || is_page_template( 'home.php' ) ) {
								get_sidebar( 'home' );
							} else {
								get_sidebar( 'default' );
							}
						}
	                
                        do_action( 'yiw_after_sidebar' );
                        do_action( 'yiw_after_sidebar_' . yiw_get_current_pagename() ); 
                    ?> 
				</div>
				
            <?php endif ?>
