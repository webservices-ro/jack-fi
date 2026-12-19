            <?php 
                wp_reset_query(); 
            ?>                  
			
            <?php if( yiw_layout_page() != 'sidebar-no' ) : ?>  
		
				<div id="sidebar" class="shop group">
					<?php do_action( 'yiw_before_sidebar' ) ?> 
					<?php do_action( 'yiw_before_sidebar_' . yiw_get_current_pagename() ) ?> 

					<?php
					// Reuse the existing home sidebar fallback: recent posts and product categories.
					get_sidebar( 'home' );
					?>
					
	                <?php 
                    if ( ! function_exists( 'dynamic_sidebar' ) || ! dynamic_sidebar( 'Shop Sidebar' ) ) {
                        // Do not fall back to the blog/default sidebar on product archives.
                        // That fallback is what shows Search, Archives and Categories here.
                        if ( class_exists( 'WC_Widget_Price_Filter' ) ) {
                            the_widget( 'WC_Widget_Price_Filter' );
                        }
                        if ( class_exists( 'WC_Widget_Product_Categories' ) ) {
                            the_widget( 'WC_Widget_Product_Categories' );
                        }
                        if ( class_exists( 'WC_Widget_Layered_Nav' ) ) {
                            the_widget( 'WC_Widget_Layered_Nav', array(
                                'title' => __( 'Filtru producător', 'yiw' ),
                            ) );
                        }
                    }
	                ?>
			
					<?php do_action( 'yiw_after_sidebar' ) ?>       
					<?php do_action( 'yiw_after_sidebar_' . yiw_get_current_pagename() ) ?> 
				</div>
				
            <?php endif ?>
