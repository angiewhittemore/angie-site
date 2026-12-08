import * as migration_20261208_030000_instagram from './20261208_030000_instagram';
import * as migration_20261208_021000_ga_id_value from './20261208_021000_ga_id_value';
import * as migration_20261208_020000_allow_google from './20261208_020000_allow_google';
import * as migration_20260918_151419_initial from './20260918_151419_initial';
import * as migration_20261207_040417_content_model from './20261207_040417_content_model';
import * as migration_20261207_041000_seed_content from './20261207_041000_seed_content';
import * as migration_20261207_102253_messages_and_plans from './20261207_102253_messages_and_plans';
import * as migration_20261207_103000_contact_and_social_prices from './20261207_103000_contact_and_social_prices';
import * as migration_20261207_104000_footer_copyright from './20261207_104000_footer_copyright';
import * as migration_20261207_104500_no_ticket_wording from './20261207_104500_no_ticket_wording';
import * as migration_20261207_104731_testimonials_and_hero_photo from './20261207_104731_testimonials_and_hero_photo';
import * as migration_20261207_105000_testimonials_content from './20261207_105000_testimonials_content';
import * as migration_20261207_131006_hero_rotating_headline from './20261207_131006_hero_rotating_headline';
import * as migration_20261207_131500_hero_headline_content from './20261207_131500_hero_headline_content';
import * as migration_20261207_140500_about_photo_caption from './20261207_140500_about_photo_caption';
import * as migration_20261207_153000_more_testimonials from './20261207_153000_more_testimonials';
import * as migration_20261207_153500_reviews_say_angie from './20261207_153500_reviews_say_angie';
import * as migration_20261207_173824_home_f_fields from './20261207_173824_home_f_fields';
import * as migration_20261207_174500_design_f_content from './20261207_174500_design_f_content';
import * as migration_20261207_183000_keyword_highlights from './20261207_183000_keyword_highlights';
import * as migration_20261207_183652_home_tags from './20261207_183652_home_tags';
import * as migration_20261207_190444_hide_services from './20261207_190444_hide_services';
import * as migration_20261207_200000_menu_order from './20261207_200000_menu_order';
import * as migration_20261208_000434_story_development from './20261208_000434_story_development';
import * as migration_20261208_001000_websites_platforms from './20261208_001000_websites_platforms';
import * as migration_20261208_010234_service_seo_fields from './20261208_010234_service_seo_fields';
import * as migration_20261208_010419_ga_id from './20261208_010419_ga_id';
import * as migration_20261208_011000_seo_copy from './20261208_011000_seo_copy';

export const migrations = [
  {
    up: migration_20260918_151419_initial.up,
    down: migration_20260918_151419_initial.down,
    name: '20260918_151419_initial',
  },
  {
    up: migration_20261207_040417_content_model.up,
    down: migration_20261207_040417_content_model.down,
    name: '20261207_040417_content_model',
  },
  {
    up: migration_20261207_041000_seed_content.up,
    down: migration_20261207_041000_seed_content.down,
    name: '20261207_041000_seed_content',
  },
  {
    up: migration_20261207_102253_messages_and_plans.up,
    down: migration_20261207_102253_messages_and_plans.down,
    name: '20261207_102253_messages_and_plans',
  },
  {
    up: migration_20261207_103000_contact_and_social_prices.up,
    down: migration_20261207_103000_contact_and_social_prices.down,
    name: '20261207_103000_contact_and_social_prices',
  },
  {
    up: migration_20261207_104000_footer_copyright.up,
    down: migration_20261207_104000_footer_copyright.down,
    name: '20261207_104000_footer_copyright',
  },
  {
    up: migration_20261207_104500_no_ticket_wording.up,
    down: migration_20261207_104500_no_ticket_wording.down,
    name: '20261207_104500_no_ticket_wording',
  },
  {
    up: migration_20261207_104731_testimonials_and_hero_photo.up,
    down: migration_20261207_104731_testimonials_and_hero_photo.down,
    name: '20261207_104731_testimonials_and_hero_photo',
  },
  {
    up: migration_20261207_105000_testimonials_content.up,
    down: migration_20261207_105000_testimonials_content.down,
    name: '20261207_105000_testimonials_content',
  },
  {
    up: migration_20261207_131006_hero_rotating_headline.up,
    down: migration_20261207_131006_hero_rotating_headline.down,
    name: '20261207_131006_hero_rotating_headline',
  },
  {
    up: migration_20261207_131500_hero_headline_content.up,
    down: migration_20261207_131500_hero_headline_content.down,
    name: '20261207_131500_hero_headline_content',
  },
  {
    up: migration_20261207_140500_about_photo_caption.up,
    down: migration_20261207_140500_about_photo_caption.down,
    name: '20261207_140500_about_photo_caption',
  },
  {
    up: migration_20261207_153000_more_testimonials.up,
    down: migration_20261207_153000_more_testimonials.down,
    name: '20261207_153000_more_testimonials',
  },
  {
    up: migration_20261207_153500_reviews_say_angie.up,
    down: migration_20261207_153500_reviews_say_angie.down,
    name: '20261207_153500_reviews_say_angie',
  },
  {
    up: migration_20261207_173824_home_f_fields.up,
    down: migration_20261207_173824_home_f_fields.down,
    name: '20261207_173824_home_f_fields',
  },
  {
    up: migration_20261207_174500_design_f_content.up,
    down: migration_20261207_174500_design_f_content.down,
    name: '20261207_174500_design_f_content',
  },
  {
    up: migration_20261207_183000_keyword_highlights.up,
    down: migration_20261207_183000_keyword_highlights.down,
    name: '20261207_183000_keyword_highlights',
  },
  {
    up: migration_20261207_183652_home_tags.up,
    down: migration_20261207_183652_home_tags.down,
    name: '20261207_183652_home_tags',
  },
  {
    up: migration_20261207_190444_hide_services.up,
    down: migration_20261207_190444_hide_services.down,
    name: '20261207_190444_hide_services',
  },
  {
    up: migration_20261207_200000_menu_order.up,
    down: migration_20261207_200000_menu_order.down,
    name: '20261207_200000_menu_order',
  },
  {
    up: migration_20261208_000434_story_development.up,
    down: migration_20261208_000434_story_development.down,
    name: '20261208_000434_story_development',
  },
  {
    up: migration_20261208_001000_websites_platforms.up,
    down: migration_20261208_001000_websites_platforms.down,
    name: '20261208_001000_websites_platforms',
  },
  {
    up: migration_20261208_010234_service_seo_fields.up,
    down: migration_20261208_010234_service_seo_fields.down,
    name: '20261208_010234_service_seo_fields',
  },
  {
    up: migration_20261208_010419_ga_id.up,
    down: migration_20261208_010419_ga_id.down,
    name: '20261208_010419_ga_id',
  },
  {
    up: migration_20261208_011000_seo_copy.up,
    down: migration_20261208_011000_seo_copy.down,
    name: '20261208_011000_seo_copy'
  },
  {
    up: migration_20261208_020000_allow_google.up,
    down: migration_20261208_020000_allow_google.down,
    name: '20261208_020000_allow_google',
  },
  {
    up: migration_20261208_021000_ga_id_value.up,
    down: migration_20261208_021000_ga_id_value.down,
    name: '20261208_021000_ga_id_value',
  },
  {
    up: migration_20261208_030000_instagram.up,
    down: migration_20261208_030000_instagram.down,
    name: '20261208_030000_instagram',
  },
];
