            <?php wp_reset_query();           
				
			    $post_id = isset( $post->ID ) ? $post->ID : 0;
            
            if( sommerce_is_showroom_page() || yiw_layout_page() != 'sidebar-no' ) : ?>  
		
				<div id="sidebar" class="group">
					<?php 
                        do_action( 'yiw_before_sidebar' );
                        do_action( 'yiw_before_sidebar_' . yiw_get_current_pagename() );

						if ( sommerce_is_showroom_page() ) {
							?>
							<section class="widget showroom-sidebar-widget" aria-labelledby="showroom-useful-links">
								<h3 id="showroom-useful-links"><?php esc_html_e( 'Linkuri Utile', 'yiw' ); ?></h3>
								<ul>
									<li><a href="<?php echo esc_url( home_url( '/termeni-conditii/' ) ); ?>"><?php esc_html_e( 'Termeni&Conditii', 'yiw' ); ?></a></li>
									<li><a href="<?php echo esc_url( home_url( '/blog/' ) ); ?>"><?php esc_html_e( 'BLOG', 'yiw' ); ?></a></li>
									<li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"><?php esc_html_e( 'Contact', 'yiw' ); ?></a></li>
									<li><a href="<?php echo esc_url( home_url( '/cum-cumpar/' ) ); ?>"><?php esc_html_e( 'Cum Cumpar', 'yiw' ); ?></a></li>
									<li><a href="<?php echo esc_url( home_url( '/retur/' ) ); ?>"><?php esc_html_e( 'Returnarea produselor', 'yiw' ); ?></a></li>
									<li><a href="<?php echo esc_url( home_url( '/contul-meu/' ) ); ?>"><?php esc_html_e( 'Contul Meu', 'yiw' ); ?></a></li>
									<li><a href="<?php echo esc_url( home_url( '/status-comanda/' ) ); ?>"><?php esc_html_e( 'Status Comanda', 'yiw' ); ?></a></li>
									<li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"><?php esc_html_e( 'Find us on Google+', 'yiw' ); ?></a></li>
								</ul>
							</section>

							<section class="widget showroom-sidebar-widget showroom-sidebar-contact" aria-labelledby="showroom-contact">
								<h3 id="showroom-contact"><?php esc_html_e( 'Cum ne gasesti', 'yiw' ); ?></h3>
								<strong><?php esc_html_e( 'Office:', 'yiw' ); ?></strong>
								<p><a href="tel:0724065445">0724.065.445</a><br /><a href="tel:0723425255">0723.425.255</a></p>
								<p><a href="mailto:support@jack-fi.ro">support@jack-fi.ro</a></p>
								<strong><?php esc_html_e( 'Departament Vanzari:', 'yiw' ); ?></strong>
								<p><a href="tel:0724065445">0724.065.445</a><br /><a href="mailto:sales@audioconcept.ro">sales@audioconcept.ro</a></p>
								<strong><?php esc_html_e( 'Departament Tehnic:', 'yiw' ); ?></strong>
								<p><a href="tel:0724065445">0724.065.445</a><br /><a href="mailto:sales@audioconcept.ro">sales@audioconcept.ro</a></p>
								<strong><?php esc_html_e( 'Adresa noastra este:', 'yiw' ); ?></strong>
								<p class="showroom-sidebar-address">
									<?php esc_html_e( 'Str. IZVOR 82-84', 'yiw' ); ?><br />
									<?php esc_html_e( 'ORAR', 'yiw' ); ?><br />
									<?php esc_html_e( 'Luni-Vineri 12-20', 'yiw' ); ?><br />
									<?php esc_html_e( 'Sambata cu programare', 'yiw' ); ?><br />
									<?php esc_html_e( 'PREALABILA 11-16', 'yiw' ); ?><br />
									<?php esc_html_e( 'Pentru detalii si programari inclusiv sambata va rugam sunati la', 'yiw' ); ?><br />
									<a href="tel:0724065445">0724.065.445</a>
								</p>
								<img class="showroom-sidebar-map" src="<?php echo esc_url( home_url( '/wp-content/uploads/2012/04/minimap.jpg' ) ); ?>" alt="<?php esc_attr_e( 'Harta - Str. Izvor 82-84', 'yiw' ); ?>" loading="lazy" />
								<p class="showroom-sidebar-anpc"><a href="<?php echo esc_url( home_url( '/protectia-consumatorului/' ) ); ?>">ANPC</a> <?php esc_html_e( 'Asociatia Nationala pentru Protectia Consumatorului', 'yiw' ); ?></p>
							</section>
							<?php
						} else {
					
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
						}
	                
                        do_action( 'yiw_after_sidebar' );
                        do_action( 'yiw_after_sidebar_' . yiw_get_current_pagename() ); 
                    ?> 
				</div>
				
            <?php endif ?>
