<?php      
/**
 * @package WordPress
 * @subpackage Beauty & Clean
 * @since 1.0
 */

get_header() ?>           
           <div class="p404 group">     
   
        
           
    
        <p>
            <?php _e('.', 'yiw') ?><br/>
            <?php printf( __('You could return to the <a href="%s">homepage</a> or search using the search box below.', 'yiw'), home_url() ) ?>
            
        </p>

        <!-- START SEARCH -->
        <form method="get" id="searchform" action="<?php echo home_url(); ?>/">
            <fieldset>
                <input type="text" name="s" id="s" value="<?php the_search_query(); ?>" />
                <input type="submit" id="searchsubmit" value="<?php _e('GO', 'yiw') ?>" />
            </fieldset>
        </form>
        <!-- END SEARCH -->
    </div>
    
<?php get_footer() ?>
