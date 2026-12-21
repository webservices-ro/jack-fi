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
                        $active_filter_keys = array( 'filter_producator', 'filter_producer', 'filter_brand', 'filter_product_cat', 'min_price', 'max_price' );
                        $active_filters = array();
                        foreach ( $active_filter_keys as $active_filter_key ) {
                            if ( isset( $_GET[ $active_filter_key ] ) && '' !== (string) $_GET[ $active_filter_key ] ) {
                                $active_filters[ $active_filter_key ] = sanitize_text_field( wp_unslash( $_GET[ $active_filter_key ] ) );
                            }
                        }
                        if ( $active_filters ) {
                            echo '<div class="widget sommerce-active-filters"><h3>' . esc_html__( 'Filtre active', 'yiw' ) . '</h3><ul>';
                            foreach ( $active_filters as $active_filter_key => $active_filter_value ) {
                                $remove_url = remove_query_arg( $active_filter_key );
                                $label = ucwords( str_replace( array( '_', '-' ), ' ', $active_filter_value ) );
                                if ( 'min_price' === $active_filter_key ) $label = __( 'Preț minim: ', 'yiw' ) . $active_filter_value;
                                if ( 'max_price' === $active_filter_key ) $label = __( 'Preț maxim: ', 'yiw' ) . $active_filter_value;
                                echo '<li><a href="' . esc_url( $remove_url ) . '"><span aria-hidden="true">×</span> ' . esc_html( $label ) . '</a></li>';
                            }
                            echo '</ul></div>';
                        }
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

                        $search_post_types = (array) get_query_var( 'post_type' );
                        $is_product_search = is_search() && in_array( 'product', $search_post_types, true );

                        // Do not fall back to the blog/default sidebar on product archives.
                        // That fallback is what shows Search, Archives and Categories here.
                        if ( class_exists( 'WC_Widget_Price_Filter' ) ) {
                            the_widget( 'WC_Widget_Price_Filter' );
                        }
                        if ( taxonomy_exists( 'product_cat' ) && ( $current_product_category || $is_product_search ) ) {
                            global $wp_query;
                            $visible_product_ids = $is_product_search && ! empty( $wp_query->posts )
                                ? wp_list_pluck( $wp_query->posts, 'ID' )
                                : array();
                            $category_terms_args = array(
                                'taxonomy'   => 'product_cat',
                                'hide_empty' => true,
                            );
                            if ( $current_product_category ) {
                                $category_navigation_parent = get_term( $current_product_category, 'product_cat' );
                                $category_navigation_parent = $category_navigation_parent && ! is_wp_error( $category_navigation_parent )
                                    ? ( (int) $category_navigation_parent->parent ?: $current_product_category )
                                    : 0;
                                $category_terms_args['parent'] = $category_navigation_parent;
                            } elseif ( $visible_product_ids ) {
                                $category_terms_args['object_ids'] = $visible_product_ids;
                            }
                            $category_terms = $is_product_search && ! $visible_product_ids
                                ? array()
                                : get_terms( $category_terms_args );
                            if ( empty( $category_terms ) && $current_product_category ) {
                                if ( ! $visible_product_ids ) {
                                    $visible_product_ids = ! empty( $wp_query->posts ) ? wp_list_pluck( $wp_query->posts, 'ID' ) : array();
                                }
                                if ( $visible_product_ids ) {
                                    $category_terms = get_terms( array(
                                        'taxonomy'   => 'product_cat',
                                        'object_ids' => $visible_product_ids,
                                        'hide_empty' => true,
                                    ) );
                                }
                            }
                            $category_filter_base = home_url( (string) wp_parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH ) );
                            $category_count_tax_query = array();
                            $category_count_producer = ! empty( $_GET['filter_producator'] ) ? sanitize_title( wp_unslash( $_GET['filter_producator'] ) ) : '';
                            if ( $category_count_producer ) {
                                foreach ( array( 'pa_producator', 'pa_producer', 'pa_brand', 'product_brand' ) as $candidate_taxonomy ) {
                                    if ( taxonomy_exists( $candidate_taxonomy ) ) {
                                        $category_count_tax_query[] = array( 'taxonomy' => $candidate_taxonomy, 'field' => 'slug', 'terms' => $category_count_producer );
                                        break;
                                    }
                                }
                            }
                            echo '<div class="widget sommerce-category-filter"><h3>' . esc_html__( 'Filtru produse', 'yiw' ) . '</h3><ul>';
                            foreach ( $category_terms as $category_term ) {
                                $category_count_query = new WP_Query( array(
                                    'post_type' => 'product', 'post_status' => 'publish', 'posts_per_page' => 1,
                                    'fields' => 'ids', 'no_found_rows' => false,
                                    'post__in' => $visible_product_ids,
                                    'tax_query' => array_merge( array( array( 'taxonomy' => 'product_cat', 'field' => 'term_id', 'terms' => (int) $category_term->term_id ) ), $category_count_tax_query ),
                                ) );
                                $category_product_count = (int) $category_count_query->found_posts;
                                $category_filter_url = add_query_arg(
                                    array_merge( wp_unslash( $_GET ), array( 'filter_product_cat' => $category_term->slug ) ),
                                    $category_filter_base
                                );
                                $display_category_count = $is_product_search
                                    ? $category_product_count
                                    : ( $category_product_count > 0 ? $category_product_count : (int) $category_term->count );
                                echo '<li><a href="' . esc_url( $category_filter_url ) . '">' . esc_html( $category_term->name ) . ' (' . $display_category_count . ')</a></li>';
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
                            if ( $producer_taxonomy && ( ! $is_product_search || $visible_product_ids ) ) {
                                $count_category_id = $current_product_category;
                                if ( ! empty( $_GET['filter_product_cat'] ) ) {
                                    $count_category = get_term_by( 'slug', sanitize_title( wp_unslash( $_GET['filter_product_cat'] ) ), 'product_cat' );
                                    if ( $count_category && ! is_wp_error( $count_category ) ) {
                                        $count_category_id = (int) $count_category->term_id;
                                    }
                                }
                                global $wp_query;
                                $producer_visible_product_ids = ! empty( $wp_query->posts ) ? wp_list_pluck( $wp_query->posts, 'ID' ) : array();
                                $producer_terms_args = array(
                                    'taxonomy'   => $producer_taxonomy,
                                    'hide_empty' => true,
                                );
                                if ( $producer_visible_product_ids ) {
                                    $producer_terms_args['object_ids'] = $producer_visible_product_ids;
                                }
                                $producer_terms = get_terms( $producer_terms_args );
                                $producer_filter_name = preg_replace( '/^pa_/', '', $producer_taxonomy );
                                $producer_count_meta_query = array();
                                if ( isset( $_GET['min_price'] ) && is_numeric( $_GET['min_price'] ) ) {
                                    $producer_count_meta_query[] = array( 'key' => '_price', 'value' => (float) $_GET['min_price'], 'compare' => '>=', 'type' => 'DECIMAL' );
                                }
                                if ( isset( $_GET['max_price'] ) && is_numeric( $_GET['max_price'] ) ) {
                                    $producer_count_meta_query[] = array( 'key' => '_price', 'value' => (float) $_GET['max_price'], 'compare' => '<=', 'type' => 'DECIMAL' );
                                }
                                echo '<div class="widget sommerce-producer-filter"><h3>' . esc_html__( 'Filtru producător', 'yiw' ) . '</h3><ul>';
                                foreach ( $producer_terms as $producer_term ) {
                                    $producer_count_tax_query = array( 'relation' => 'AND' );
                                    if ( $count_category_id ) {
                                        $producer_count_tax_query[] = array(
                                            'taxonomy' => 'product_cat',
                                            'field'    => 'term_id',
                                            'terms'    => $count_category_id,
                                        );
                                    }
                                    $producer_count_tax_query[] = array(
                                        'taxonomy' => $producer_taxonomy,
                                        'field'    => 'term_id',
                                        'terms'    => (int) $producer_term->term_id,
                                    );
                                    $producer_count_query = new WP_Query( array(
                                        'post_type'      => 'product',
                                        'post_status'    => 'publish',
                                        'posts_per_page' => 1,
                                        'fields'         => 'ids',
                                        'no_found_rows'  => false,
                                        'meta_query'     => $producer_count_meta_query,
                                        'post__in'       => $producer_visible_product_ids,
                                        'tax_query'      => $producer_count_tax_query,
                                    ) );
                                    $scoped_producer_count = (int) $producer_count_query->found_posts;
                                    wp_reset_postdata();
                                    $producer_url = add_query_arg(
                                        array_merge( wp_unslash( $_GET ), array( 'filter_' . $producer_filter_name => $producer_term->slug ) ),
                                        home_url( (string) wp_parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH ) )
                                    );
                                    if ( $scoped_producer_count > 0 ) {
                                        echo '<li><a href="' . esc_url( $producer_url ) . '">' . esc_html( $producer_term->name ) . ' (' . $scoped_producer_count . ')</a></li>';
                                    }
                                }
                                echo '</ul></div>';
                            }
                        }
                    }
	                ?>
			
					<?php do_action( 'yiw_after_sidebar' ) ?>       
					<?php do_action( 'yiw_after_sidebar_' . yiw_get_current_pagename() ) ?> 
				</div>
				
            <?php endif ?>
