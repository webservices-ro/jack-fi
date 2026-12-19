            <?php 
                wp_reset_query(); 
            ?>                  
			
            <?php if( yiw_layout_page() != 'sidebar-no' ) : ?>  
		
				<div id="sidebar" class="shop group">
					<?php do_action( 'yiw_before_sidebar' ) ?> 
					<?php do_action( 'yiw_before_sidebar_' . yiw_get_current_pagename() ) ?> 

					<?php
					?>

	                <?php 
                    if ( ! function_exists( 'dynamic_sidebar' ) || ! dynamic_sidebar( 'Shop Sidebar' ) ) {
                        $queried_product_category = get_queried_object();
                        $current_product_category = ( $queried_product_category instanceof WP_Term && 'product_cat' === $queried_product_category->taxonomy )
                            ? (int) $queried_product_category->term_id
                            : 0;

                        // Some legacy rewrite rules expose /categorie/.../ as a page
                        // instead of a product_cat query. Resolve its deepest slug.
                        if ( ! $current_product_category && taxonomy_exists( 'product_cat' ) ) {
                            $path = trim( (string) wp_parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH ), '/' );
                            $segments = array_values( array_filter( explode( '/', $path ) ) );
                            $fallback_category = false;
                            for ( $segment_count = count( $segments ); $segment_count > 0 && ! $fallback_category; $segment_count-- ) {
                                $fallback_category = get_term_by( 'slug', sanitize_title( implode( '-', array_slice( $segments, -$segment_count ) ) ), 'product_cat' );
                            }
                            if ( ! $fallback_category ) {
                                foreach ( array_reverse( $segments ) as $segment ) {
                                    $fallback_category = get_term_by( 'slug', sanitize_title( $segment ), 'product_cat' );
                                    if ( $fallback_category ) break;
                                }
                            }
                            $current_product_category = $fallback_category ? (int) $fallback_category->term_id : 0;
                        }

                        // Do not fall back to the blog/default sidebar on product archives.
                        // That fallback is what shows Search, Archives and Categories here.
                        if ( class_exists( 'WC_Widget_Price_Filter' ) ) {
                            the_widget( 'WC_Widget_Price_Filter' );
                        }
                        if ( taxonomy_exists( 'product_cat' ) && $current_product_category ) {
                            $category_navigation_parent = get_term( $current_product_category, 'product_cat' );
                            $category_navigation_parent = $category_navigation_parent && ! is_wp_error( $category_navigation_parent )
                                ? ( (int) $category_navigation_parent->parent ?: $current_product_category )
                                : 0;
                            $category_terms = get_terms( array(
                                'taxonomy'   => 'product_cat',
                                'parent'     => $category_navigation_parent,
                                'hide_empty' => true,
                            ) );
                            $category_filter_base = home_url( (string) wp_parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH ) );
                            echo '<div class="widget"><h3>' . esc_html__( 'Categorii produse', 'yiw' ) . '</h3><ul>';
                            foreach ( $category_terms as $category_term ) {
                                $category_filter_url = add_query_arg(
                                    array_merge( wp_unslash( $_GET ), array( 'filter_product_cat' => $category_term->slug ) ),
                                    $category_filter_base
                                );
                                echo '<li><a href="' . esc_url( $category_filter_url ) . '">' . esc_html( $category_term->name ) . ' (' . (int) $category_term->count . ')</a></li>';
                            }
                            echo '</ul></div>';

                            $producer_taxonomy = '';
                            foreach ( array( 'pa_producator', 'pa_producer', 'pa_brand', 'product_brand' ) as $candidate_taxonomy ) {
                                if ( taxonomy_exists( $candidate_taxonomy ) ) {
                                    $producer_taxonomy = $candidate_taxonomy;
                                    break;
                                }
                            }
                            foreach ( get_object_taxonomies( 'product', 'objects' ) as $taxonomy_name => $taxonomy_object ) {
                                if ( $producer_taxonomy ) break;
                                $taxonomy_label = remove_accents( strtolower( $taxonomy_object->label . ' ' . $taxonomy_name ) );
                                if ( false !== strpos( $taxonomy_label, 'producator' ) || false !== strpos( $taxonomy_label, 'brand' ) ) {
                                    $producer_taxonomy = $taxonomy_name;
                                    break;
                                }
                            }
                            if ( class_exists( 'WC_Widget_Layered_Nav' ) ) {
                                $producer_widget_args = array( 'title' => __( 'Filtru producător', 'yiw' ) );
                                if ( $producer_taxonomy ) {
                                    $producer_widget_args['taxonomy'] = $producer_taxonomy;
                                }
                                the_widget( 'WC_Widget_Layered_Nav', $producer_widget_args );
                            }
                        }
                    }
	                ?>
			
					<?php do_action( 'yiw_after_sidebar' ) ?>       
					<?php do_action( 'yiw_after_sidebar_' . yiw_get_current_pagename() ) ?> 
				</div>
				
            <?php endif ?>
