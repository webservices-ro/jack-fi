<?php
/**
 * Default homepage sidebar shown when no WordPress widgets are assigned.
 *
 * @package WordPress
 * @subpackage YIW Themes
 */

$recent_posts = get_posts(
	array(
		'post_type'           => 'post',
		'post_status'         => 'publish',
		'posts_per_page'      => 2,
		'ignore_sticky_posts' => true,
	)
);
?>

<?php if ( ! empty( $recent_posts ) ) : ?>
	<div class="widget sommerce-home-news">
		<ul>
			<?php foreach ( $recent_posts as $recent_post ) : ?>
				<li>
					<a class="sommerce-home-news__thumb" href="<?php echo esc_url( get_permalink( $recent_post ) ); ?>">
						<?php
						if ( has_post_thumbnail( $recent_post ) ) {
							echo get_the_post_thumbnail( $recent_post, array( 75, 75 ), array( 'loading' => 'lazy' ) );
						}
						?>
					</a>
					<span class="sommerce-home-news__content">
						<a href="<?php echo esc_url( get_permalink( $recent_post ) ); ?>"><?php echo esc_html( get_the_title( $recent_post ) ); ?></a>
						<time datetime="<?php echo esc_attr( get_the_date( DATE_W3C, $recent_post ) ); ?>"><?php echo esc_html( get_the_date( get_option( 'date_format' ), $recent_post ) ); ?></time>
					</span>
				</li>
			<?php endforeach; ?>
		</ul>
	</div>
<?php endif; ?>

<?php if ( taxonomy_exists( 'product_cat' ) ) : ?>
	<div class="widget sommerce-home-categories">
		<h3><?php esc_html_e( 'Product Categories', 'yiw' ); ?></h3>
		<ul>
			<?php
			wp_list_categories(
				array(
					'taxonomy'   => 'product_cat',
					'title_li'   => '',
					'hide_empty' => true,
					'depth'      => 1,
				)
			);
			?>
		</ul>
	</div>
<?php endif; ?>
