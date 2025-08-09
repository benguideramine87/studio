
'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type Language = 'arabic' | 'english' | 'french';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, ...args: (string | number)[]) => string; 
}

// Simple dictionary for translations
const translations: Record<string, Record<Language, string>> = {
    'app_name': { arabic: 'مدينتي', english: 'MY CITY', french: 'MA VILLE' },
    'close': { arabic: 'إغلاق', english: 'Close', french: 'Fermer' },
    // Header
    'settings': { arabic: 'الإعدادات', english: 'Settings', french: 'Paramètres' },
    'choose_language': { arabic: 'اختيار اللغة', english: 'Choose Language', french: 'Choisir la langue' },
    'arabic': { arabic: 'العربية', english: 'العربية', french: 'Arabe' },
    'english': { arabic: 'English', english: 'English', french: 'Anglais' },
    'french': { arabic: 'Français', english: 'Français', french: 'Français' },
    'account_settings_link': { arabic: 'إعدادات الحساب', english: 'Account Settings', french: 'Paramètres du compte' },
    'day_mode': { arabic: 'الوضع النهاري', english: 'Light Mode', french: 'Mode Jour' },
    'night_mode': { arabic: 'الوضع الليلي', english: 'Dark Mode', french: 'Mode Nuit' },
    'logout': { arabic: 'تسجيل الخروج', english: 'Log Out', french: 'Déconnexion' },
    'search_advanced': { arabic: 'بحث متقدم', english: 'Advanced Search', french: 'Recherche Avancée' },
    'country': { arabic: 'الدولة', english: 'Country', french: 'Pays' },
    'city': { arabic: 'المدينة', english: 'City', french: 'Ville' },
    'report_type': { arabic: 'نوع المنشور', english: 'Post Type', french: 'Type de publication' },
    'keywords': { arabic: 'كلمات مفتاحية', english: 'Keywords', french: 'Mots-clés' },
    'search': { arabic: 'بحث', english: 'Search', french: 'Rechercher' },
    'notifications': { arabic: 'الإشعارات', english: 'Notifications', french: 'Notifications' },
    'keywords_placeholder': { arabic: 'ابحث عن أي شيء...', english: 'Search for anything...', french: 'Rechercher quelque chose...' },
    'add_reply_placeholder': { arabic: 'أضف رداً...', english: 'Add a reply...', french: 'Ajouter une réponse...' },
    
    // Bottom Nav
    'home': { arabic: 'الرئيسية', english: 'Home', french: 'Accueil' },
    'add_post': { arabic: 'إضافة منشور', english: 'Add Post', french: 'Ajouter' },
    'my_account': { arabic: 'حسابي', english: 'My Account', french: 'Mon Compte' },
    
    // Account Page
    'edit_profile': { arabic: 'تعديل الملف الشخصي', english: 'Edit Profile', french: 'Modifier le profil' },
    'premium_user_bio': { arabic: 'مواطن يهتم بتطوير مدينته. أبلغ عن المشاكل وأساهم في الحلول.', english: 'A citizen who cares about developing his city. I report problems and contribute to solutions.', french: 'Un citoyen soucieux de développer sa ville. Je signale les problèmes et contribue aux solutions.' },
    'location_riyadh': { arabic: 'الرياض, السعودية', english: 'Riyadh, Saudi Arabia', french: 'Riyad, Arabie Saoudite' },
    'joined_at': { arabic: 'انضم في', english: 'Joined', french: 'A rejoint en' },
    'followers': { arabic: 'متابع', english: 'Followers', french: 'Abonnés' },
    'following': { arabic: 'متابَع', english: 'Following', french: 'Abonnements' },
    'upgrade_premium': { arabic: 'الترقية إلى حساب مميز', english: 'Upgrade to Premium', french: 'Passer à Premium' },
    'upgrade_premium_desc': { arabic: 'احصل على علامة التوثيق وميزة "تم" على المنشورات للمساعدة في تتبع حل المشاكل.', english: 'Get the verification badge and "Done" feature on posts to help track problem resolution.', french: 'Obtenez le badge de vérification et la fonction "Terminé" sur les publications pour aider à suivre la résolution des problèmes.' },
    'subscribe_now': { arabic: 'اشترك الآن (شهرياً)', english: 'Subscribe Now (Monthly)', french: 'Abonnez-vous (Mensuel)' },
    'posts': { arabic: 'المنشورات', english: 'Posts', french: 'Publications' },
    'replies': { arabic: 'الردود', english: 'Replies', french: 'Réponses' },
    'likes': { arabic: 'الإعجابات', english: 'Likes', french: 'J\'aime' },
    'no_posts_yet': { arabic: 'لا توجد منشورات حتى الآن.', english: 'No posts yet.', french: 'Aucune publication pour le moment.' },
    'no_replies_yet': { arabic: 'لا توجد ردود حتى الآن.', english: 'No replies yet.', french: 'Aucune réponse pour le moment.' },
    'no_likes_yet': { arabic: 'لا توجد إعجابات حتى الآن.', english: 'No likes yet.', french: 'Aucun "J\'aime" pour le moment.' },
    'my_cities': { arabic: 'مدني', english: 'My Cities', french: 'Mes Villes' },
    'my_cities_desc': { arabic: 'إدارة قائمة المدن التي تهتم بها.', english: 'Manage the list of cities you are interested in.', french: 'Gérez la liste des villes qui vous intéressent.' },
    'manage_cities': { arabic: 'إدارة', english: 'Manage', french: 'Gérer' },
    'no_cities_followed': { arabic: 'أنت لا تتابع أي مدينة حالياً.', english: 'You are not currently following any cities.', french: 'Vous ne suivez actuellement aucune ville.' },
    'follow': { arabic: 'متابعة', english: 'Follow', french: 'Suivre' },
    'report_account': { arabic: 'الإبلاغ عن الحساب', english: 'Report Account', french: 'Signaler le compte' },
    'block_user': { arabic: 'حظر المستخدم', english: 'Block User', french: 'Bloquer l\'utilisateur' },
    'report_user_success': { arabic: 'شكراً لك، تم استلام بلاغك وسنقوم بمراجعته.', english: 'Thank you, your report has been received and will be reviewed.', french: 'Merci, votre signalement a été reçu et sera examiné.' },


    // Auth Page
    'login': { arabic: 'تسجيل الدخول', english: 'Login', french: 'Connexion' },
    'register': { arabic: 'حساب جديد', english: 'New Account', french: 'Nouveau Compte' },
    'register_new_account': { arabic: 'إنشاء حساب جديد', english: 'Create a New Account', french: 'Créer un nouveau compte' },
    'invalid_email': { arabic: 'البريد الإلكتروني غير صالح', english: 'Invalid email', french: 'Email invalide' },
    'password_required': { arabic: 'كلمة المرور مطلوبة', english: 'Password is required', french: 'Mot de passe requis' },
    'password_min_length': { arabic: 'يجب أن تكون كلمة المرور {0} أحرف على الأقل', english: 'Password must be at least {0} characters', french: 'Le mot de passe doit contenir au moins {0} caractères' },
    'passwords_no_match': { arabic: 'كلمتا المرور غير متطابقتين', english: 'Passwords do not match', french: 'Les mots de passe ne correspondent pas' },
    'facebook': { arabic: 'فيسبوك', english: 'Facebook', french: 'Facebook' },
    'google': { arabic: 'Google', english: 'Google', french: 'Google' },
    'or_continue_with': { arabic: 'أو أكمل بـ', english: 'Or continue with', french: 'Ou continuer avec' },
    'email': { arabic: 'البريد الإلكتروني', english: 'Email', french: 'Email' },
    'password': { arabic: 'كلمة المرور', english: 'Password', french: 'Mot de passe' },
    'forgot_password': { arabic: 'هل نسيت كلمة المرور؟', english: 'Forgot password?', french: 'Mot de passe oublié ?' },
    'confirm_password': { arabic: 'تأكيد كلمة المرور', english: 'Confirm Password', french: 'Confirmer le mot de passe' },
    'create_account': { arabic: 'إنشاء حساب', english: 'Create Account', french: 'Créer un compte' },
    'welcome_message': { arabic: 'أهلاً بك. لنبدأ.', english: 'Welcome. Let\'s get started.', french: 'Bienvenue. Commençons.' },
    'terms_agreement_prefix': { arabic: 'بالنقر على "متابعة"، فإنك توافق على', english: 'By clicking continue, you agree to our', french: 'En cliquant sur continuer, vous acceptez nos' },
    'terms_of_service': { arabic: 'شروط الخدمة', english: 'Terms of Service', french: 'Conditions d\'utilisation' },
    'and': { arabic: 'و', english: 'and', french: 'et' },
    'privacy_policy': { arabic: 'سياسة الخصوصية', english: 'Privacy Policy', french: 'Politique de confidentialité' },
    'signup': { arabic: 'تسجيل', english: 'Sign Up', french: 'Inscription' },
    'upgrade_account': { arabic: 'ترقية', english: 'Upgrade', french: 'Mettre à niveau' },
    'firstName': { arabic: 'الاسم الأول', english: 'First Name', french: 'Prénom' },
    'lastName': { arabic: 'اسم العائلة', english: 'Last Name', french: 'Nom de famille' },
    'handle': { arabic: 'اسم المستخدم', english: 'Username', french: 'Nom d\'utilisateur' },
    'birthDate': { arabic: 'تاريخ الميلاد', english: 'Date of Birth', french: 'Date de naissance' },
    'occupation': { arabic: 'المهنة (اختياري)', english: 'Occupation (Optional)', french: 'Profession (Optionnel)' },
    'education': { arabic: 'المؤسسة التعليمية (اختياري)', english: 'Education/Institution (Optional)', french: 'Éducation/Institution (Optionnel)' },
    'firstName_required': { arabic: 'الاسم الأول مطلوب', english: 'First name is required', french: 'Le prénom est requis' },
    'lastName_required': { arabic: 'اسم العائلة مطلوب', english: 'Last name is required', french: 'Le nom de famille est requis' },
    'handle_min_length': { arabic: 'يجب أن يكون اسم المستخدم {0} أحرف على الأقل', english: 'Username must be at least {0} characters', french: 'Le nom d\'utilisateur doit contenir au moins {0} caractères' },
    'handle_invalid': { arabic: 'اسم مستخدم غير صالح', english: 'Invalid username', french: 'Nom d\'utilisateur invalide' },
    'birthDate_required': { arabic: 'تاريخ الميلاد مطلوب', english: 'Date of birth is required', french: 'La date de naissance est requise' },
    'age_restriction_error': { arabic: 'يجب أن يكون عمرك 18 سنة على الأقل', english: 'You must be at least 18 years old', french: 'Vous devez avoir au moins 18 ans' },
    'country_required': { arabic: 'الدولة مطلوبة', english: 'Country is required', french: 'Le pays est requis' },
    'city_required': { arabic: 'المدينة مطلوبة', english: 'City is required', french: 'La ville est requise' },
    'select_date': { arabic: 'اختر تاريخ', english: 'Select a date', french: 'Sélectionnez une date' },
    'home_address': { arabic: 'عنوان السكن (إجباري)', english: 'Home Address (Required)', french: 'Adresse de domicile (Obligatoire)' },
    'work_address': { arabic: 'عنوان العمل', english: 'Work Address', french: 'Adresse professionnelle' },
    'optional': { arabic: 'اختياري', english: 'Optional', french: 'Optionnel' },

    // Location Hierarchy
    'governorate': { arabic: 'الولاية', english: 'Governorate', french: 'Gouvernorat' },
    'delegation': { arabic: 'المعتمدية', english: 'Delegation', french: 'Délégation' },
    'sector': { arabic: 'العمادة', english: 'Sector', french: 'Imada' },
    'governorate_required': { arabic: 'الولاية مطلوبة', english: 'Governorate is required', french: 'Le gouvernorat est requis' },
    'delegation_required': { arabic: 'المعتمدية مطلوبة', english: 'Delegation is required', french: 'La délégation est requise' },
    'sector_required': { arabic: 'العمادة مطلوبة', english: 'Sector is required', french: 'L\'imada est requise' },
    'select_governorate': { arabic: 'اختر الولاية', english: 'Select Governorate', french: 'Sélectionner le gouvernorat' },
    'select_delegation': { arabic: 'اختر المعتمدية', english: 'Select Delegation', french: 'Sélectionner la délégation' },
    'select_sector': { arabic: 'اختر العمادة', english: 'Select Sector', french: 'Sélectionner l\'imada' },
    'location_required_err': { arabic: 'تحديد المكان إجباري.', english: 'Location is required.', french: 'L\'emplacement est requis.' },

    // New Post Flow
    'create_new_post': { arabic: 'إنشاء منشور جديد', english: 'Create New Post', french: 'Créer une nouvelle publication' },
    'create_report_title': { arabic: 'إنشاء بلاغ', english: 'Create a Report', french: 'Créer un signalement' },
    'create_report_desc': { arabic: 'للإبلاغ عن مشاكل بلدية مثل الحفر، النفايات، أو الإنارة.', english: 'To report municipal issues like potholes, waste, or lighting.', french: 'Pour signaler des problèmes municipaux comme les nids-de-poule, les déchets ou l\'éclairage.' },
    'create_post_title': { arabic: 'كتابة منشور', english: 'Write a Post', french: 'Écrire une publication' },
    'create_post_desc': { arabic: 'لمشاركة الأخبار، الأفكار، أو أي موضوع عام مع مجتمعك.', english: 'To share news, ideas, or any general topic with your community.', french: 'Pour partager des nouvelles, des idées ou tout sujet général avec votre communauté.' },
    'new_post_dialog_desc': { arabic: 'ماذا تريد أن تنشر اليوم؟', english: 'What would you like to post today?', french: 'Que souhaitez-vous publier aujourd\'hui ?' },
    'what_happening': { arabic: 'ما الذي يحدث؟', english: 'What\'s happening?', french: 'Qu\'est-ce qui se passe ?' },
    'add_image': { arabic: 'إضافة صورة', english: 'Add Image', french: 'Ajouter une image' },
    'image_preview_alt': { arabic: 'معاينة الصورة', english: 'Image preview', french: 'Aperçu de l\'image' },
    'post_type': { arabic: 'نوع المنشور', english: 'Post Type', french: 'Type de publication' },
    'post': { arabic: 'منشور', english: 'Post', french: 'Publication' },
    'problem': { arabic: 'بلاغ', english: 'Report', french: 'Signalement' },
    'post_type_required': { arabic: 'الرجاء اختيار نوع المنشور.', english: 'Please select a post type.', french: 'Veuillez sélectionner un type de publication.' },
    'content_min_length': { arabic: 'الرجاء كتابة وصف لا يقل عن {0} أحرف.', english: 'Please enter a description of at least {0} characters.', french: 'Veuillez saisir une description d\'au moins {0} caractères.' },
    'choose_problem_type': { arabic: 'اختر نوع البلاغ', english: 'Choose report type', french: 'Choisissez le type de signalement' },
    'problem_type': { arabic: 'نوع البلاغ', english: 'Report Type', french: 'Type de signalement' },
    'problem_type_required_err': { arabic: 'نوع البلاغ إجباري.', english: 'Report type is required.', french: 'Le type de signalement est requis.' },
    'location_field': { arabic: 'الموقع', english: 'Location', french: 'Emplacement' },
    'publish': { arabic: 'نشر', english: 'Publish', french: 'Publier' },
    'analyzing_report': { arabic: 'يقوم المحلل الذكي بتحليل بلاغك...', english: 'AI is analyzing your report...', french: 'L\'IA analyse votre rapport...' },
    'report_published': { arabic: 'تم نشر البلاغ بنجاح!', english: 'Report published successfully!', french: 'Signalement publié avec succès !' },
    'post_published': { arabic: 'تم نشر المنشور بنجاح!', english: 'Post published successfully!', french: 'Publication réussie !' },
    'post_failed_title': { arabic: 'فشل النشر', english: 'Failed to publish', french: 'Échec de la publication' },
    'post_failed_desc': { arabic: 'حدث خطأ. يرجى المحاولة مرة أخرى.', english: 'An error occurred. Please try again.', french: 'Une erreur est survenue. Veuillez réessayer.' },
    'use_my_location': { arabic: 'استخدام موقعي الحالي', english: 'Use my current location', french: 'Utiliser ma position actuelle' },
    'coordinates_lat_lon': { arabic: 'الإحداثيات: {0} عرض, {1} طول', english: 'Coords: {0} lat, {1} lon', french: 'Coords : {0} lat, {1} lon' },
    'gps_not_supported': { arabic: 'متصفحك لا يدعم خدمة تحديد المواقع.', english: 'Your browser does not support Geolocation.', french: 'Votre navigateur ne prend pas en charge la géolocalisation.' },
    'gps_error_title': { arabic: 'خطأ في تحديد الموقع', english: 'Location Error', french: 'Erreur de localisation' },
    'gps_error_default': { arabic: 'لم نتمكن من تحديد موقعك الحالي.', english: 'Could not determine your current location.', french: 'Impossible de déterminer votre position actuelle.' },
    'gps_permission_denied': { arabic: 'لقد رفضت الإذن بالوصول إلى موقعك. يرجى تمكينه من إعدادات المتصفح.', english: 'You denied permission to access your location. Please enable it in browser settings.', french: 'Vous avez refusé l\'autorisation d\'accéder à votre position. Veuillez l\'activer dans les paramètres du navigateur.' },
    'gps_success': { arabic: 'تم تحديد الموقع بنجاح!', english: 'Location fetched successfully!', french: 'Position récupérée avec succès !' },

    // Municipal-specific problem types
    'infrastructure': { arabic: 'بنية تحتية', english: 'Infrastructure', french: 'Infrastructure' },
    'municipal_services': { arabic: 'خدمات بلدية', english: 'Municipal Services', french: 'Services Municipaux' },
    'health_services': { arabic: 'خدمات صحية', english: 'Health Services', french: 'Services de Santé' },
    'administrative_services': { arabic: 'خدمات إدارية', english: 'Administrative Services', french: 'Services Administratifs' },
    'transport_services': { arabic: 'خدمات النقل', english: 'Transport Services', french: 'Services de Transport' },
    'other': { arabic: 'أخرى', english: 'Other', french: 'Autre' },


    // Notifications Page
    'no_new_notifications': { arabic: 'لا توجد إشعارات جديدة.', english: 'No new notifications.', french: 'Aucune nouvelle notification.' },

    // Home Page
    'all': { arabic: 'الكل', english: 'All', french: 'Tous' },
    'my_city': { arabic: 'مدينتي', english: 'My City', french: 'Ma Ville' },
    'welcome_to_app': { arabic: 'مرحباً بك في مدينتي', english: 'Welcome to MY CITY', french: 'Bienvenue à MA VILLE' },
    'login_prompt': { arabic: 'سجل الدخول أو أنشئ حسابًا جديدًا لمشاركة التقارير والتفاعل مع مجتمعك.', english: 'Log in or create a new account to share reports and interact with your community.', french: 'Connectez-vous ou créez un nouveau compte pour partager des rapports et interagir avec votre communauté.' },
    
    // Settings Page
    'settings_page_desc': { arabic: 'إدارة حسابك وتفضيلاتك.', english: 'Manage your account and preferences.', french: 'Gérez votre compte et vos préférences.' },
    'edit_profile_link': { arabic: 'تعديل الملف الشخصي', english: 'Edit Profile', french: 'Modifier le profil' },
    'change_password': { arabic: 'تغيير كلمة المرور', english: 'Change Password', french: 'Changer le mot de passe' },
    'notifications_settings': { arabic: 'إعدادات الإشعارات', english: 'Notifications Settings', french: 'Paramètres des notifications' },
    'push_notifications': { arabic: 'إشعارات الدفع', english: 'Push Notifications', french: 'Notifications Push' },
    'email_notifications': { arabic: 'الإشعارات عبر البريد الإلكتروني', english: 'Email Notifications', french: 'Notifications par e-mail' },
    'in_app_notifications': { arabic: 'الإشعارات داخل التطبيق', english: 'In-app Notifications', french: 'Notifications in-app' },
    'advanced_settings': { arabic: 'إعدادات متقدمة', english: 'Advanced Settings', french: 'Paramètres avancés' },


    // Post Card
    'advertisement': { arabic: 'إعلان ممول', english: 'Sponsored Ad', french: 'Publicité sponsorisée' },
    'save_post': { arabic: 'حفظ المنشور', english: 'Save Post', french: 'Sauvegarder la publication' },
    'problem_solved': { arabic: 'تم حل البلاغ', english: 'Report Resolved', french: 'Signalement Résolu' },
    'officials_only_toast': { arabic: 'خاص بالحسابات المميزة', english: 'For premium accounts only', french: 'Pour les comptes premium uniquement' },
    'report_post': { arabic: 'الإبلاغ عن المنشور', english: 'Report Post', french: 'Signaler la publication' },
    'report_post_success': { arabic: 'شكراً لك على الإبلاغ.', english: 'Thank you for your report.', french: 'Merci pour votre signalement.' },
    'report_post_success_desc': { arabic: 'سنقوم بمراجعة المنشور واتخاذ الإجراء المناسب.', english: 'We will review the post and take appropriate action.', french: 'Nous examinerons la publication et prendrons les mesures appropriées.' },
    'follow_user': { arabic: 'متابعة المستخدم', english: 'Follow User', french: 'Suivre l\'utilisateur' },
    'unfollow_user': { arabic: 'إلغاء متابعة المستخدم', english: 'Unfollow User', french: 'Ne plus suivre l\'utilisateur' },
    'by': { arabic: 'بواسطة', english: 'by', french: 'par' },
    'click_when_received': { arabic: 'اضغط هنا عند استلام البلاغ', english: 'Click here when report is received', french: 'Cliquez ici lorsque le rapport est reçu' },
    'click_when_solved': { arabic: 'اضغط هنا عند حل المشكلة', english: 'Click here when problem is solved', french: 'Cliquez ici lorsque le problème est résolu' },
    'status_received': { arabic: 'قيد المتابعة', english: 'In Progress', french: 'En cours' },
    'received_by_line': { arabic: 'تم الاستلام بواسطة', english: 'Received by', french: 'Reçu par' },
    'solved_by_line': { arabic: 'تم الحل بواسطة', english: 'Solved by', french: 'Résolu par' },
    'now': { arabic: 'الآن', english: 'now', french: 'maintenant' },
    'seconds_short': { arabic: '{0}ث', english: '{0}s', french: '{0}s' },
    'minutes_short': { arabic: '{0}د', english: '{0}m', french: '{0}m' },
    'hours_short': { arabic: '{0}س', english: '{0}h', french: '{0}h' },
    'days_short': { arabic: '{0}ي', english: '{0}d', french: '{0}j' },
    'share_whatsapp': { arabic: 'مشاركة عبر واتساب', english: 'Share on WhatsApp', french: 'Partager sur WhatsApp' },
    'share_twitter': { arabic: 'مشاركة على تويتر', english: 'Share on Twitter', french: 'Partager sur Twitter' },
    'share_facebook': { arabic: 'مشاركة على فيسبوك', english: 'Share on Facebook', french: 'Partager sur Facebook' },
    'copy_link': { arabic: 'نسخ الرابط', english: 'Copy Link', french: 'Copier le lien' },
    'link_copied': { arabic: 'تم نسخ الرابط!', english: 'Link copied!', french: 'Lien copié !' },
    'copy_failed': { arabic: 'فشل نسخ الرابط', english: 'Failed to copy link', french: 'Échec de la copie du lien' },
    'repost': { arabic: 'إعادة نشر', english: 'Repost', french: 'Republier' },
    'share': { arabic: 'مشاركة', english: 'Share', french: 'Partager' },


    // Stats Page
    'statistics': { arabic: 'الإحصائيات', english: 'Statistics', french: 'Statistiques' },
    'statistics_for_city': { arabic: 'إحصائيات مدينة {0}', english: 'Statistics for {0}', french: 'Statistiques pour {0}' },
    'statistics_page_desc': { arabic: 'تحليل اتجاهات البلاغات والإحصائيات لأي مدينة.', english: 'Analyze report trends and statistics for any city.', french: 'Analysez les tendances et les statistiques des rapports pour n\'importe quelle ville.' },
    'search_by_city': { arabic: 'البحث عن مدينة أخرى...', english: 'Search for another city...', french: 'Rechercher une autre ville...' },
    'total_reports': { arabic: 'إجمالي البلاغات', english: 'Total Reports', french: 'Total des signalements' },
    'solved_reports': { arabic: 'تم حلها', english: 'Solved', french: 'Résolus' },
    'received_reports': { arabic: 'تم استلامها', english: 'Received', french: 'Reçus' },
    'pending_reports': { arabic: 'قيد الانتظار', english: 'Pending', french: 'En attente' },
    'problems_by_type': { arabic: 'البلاغات حسب النوع', english: 'Reports by Type', french: 'Signalements par type' },
    'problems_by_type_desc': { arabic: 'توزيع البلاغات حسب النوع في مدينة {0}.', english: 'Distribution of reports by type in {0}.', french: 'Répartition des signalements par type à {0}.' },
    'reports_of_type': { arabic: 'بلاغات {0}', english: '{0} Reports', french: 'Signalements {0}' },
    'table_type': { arabic: 'النوع', english: 'Type', french: 'Type' },
    'table_total': { arabic: 'الإجمالي', english: 'Total', french: 'Total' },
    'table_received': { arabic: 'تم استلامها', english: 'Received', french: 'Reçus' },
    'table_solved': { arabic: 'تم حلها', english: 'Solved', french: 'Résolus' },
    'table_pending': { arabic: 'قيد الانتظار', english: 'Pending', french: 'En attente' },
    'reports_overview': { arabic: 'نظرة عامة عن حالة البلاغات', english: 'Overview of report statuses', french: 'Aperçu de l\'état des signalements' },
    'reports_overview_desc': { arabic: 'توزيع البلاغات التي تم حلها والتي قيد الانتظار.', english: 'Distribution of solved and pending reports.', french: 'Distribution des signalements résolus et en attente.' },
    'time_range': { arabic: 'النطاق الزمني', english: 'Time Range', french: 'Période' },
    'last_24_hours': { arabic: 'آخر 24 ساعة', english: 'Last 24 Hours', french: 'Dernières 24h' },
    'last_week': { arabic: 'آخر أسبوع', english: 'Last Week', french: 'Dernière semaine' },
    'last_month': { arabic: 'آخر شهر', english: 'Last Month', french: 'Dernier mois' },
    'last_3_months': { arabic: 'آخر 3 أشهر', english: 'Last 3 Months', french: '3 derniers mois' },
    'all_time': { arabic: 'كل الأوقات', english: 'All Time', french: 'Tout le temps' },
    'country_placeholder': { arabic: 'اختر الدولة', english: 'Select Country', french: 'Sélectionner le pays' },
    'saudi_arabia': { arabic: 'المملكة العربية السعودية', english: 'Saudi Arabia', french: 'Arabie Saoudite' },
    'egypt': { arabic: 'مصر', english: 'Egypt', french: 'Égypte' },
    'uae': { arabic: 'الإمارات العربية المتحدة', english: 'United Arab Emirates', french: 'Émirats Arabes Unis' },
    'kuwait': { arabic: 'الكويت', english: 'Kuwait', french: 'Koweït' },
    'qatar': { arabic: 'قطر', english: 'Qatar', french: 'Qatar' },
    'bahrain': { arabic: 'البحرين', english: 'Bahrain', french: 'Bahreïn' },
    'oman': { arabic: 'عُمان', english: 'Oman', french: 'Oman' },
    'jordan': { arabic: 'الأردن', english: 'Jordan', french: 'Jordanie' },
    'lebanon': { arabic: 'لبنان', english: 'Lebanon', french: 'Liban' },
    'morocco': { arabic: 'المغرب', english: 'Morocco', french: 'Maroc' },
    'algeria': { arabic: 'الجزائر', english: 'Algeria', french: 'Algérie' },
    'tunisia': { arabic: 'تونس', english: 'Tunisia', french: 'Tunisie' },
    'no_stats_for_city': { arabic: 'لا توجد بيانات إحصائية لمدينة {0} حالياً.', english: 'No statistical data for {0} currently.', french: 'Aucune donnée statistique pour {0} actuellement.' },
    'city_performance_rating': { arabic: 'تقييم أداء المدينة', english: 'City Performance Rating', french: 'Évaluation de la performance de la ville' },
    'city_performance_rating_desc': { arabic: 'يعكس هذا التقييم فعالية الجهات المسؤولة في حل البلاغات.', english: 'This rating reflects the effectiveness of authorities in resolving reports.', french: 'Cette note reflète l\'efficacité des autorités à résoudre les signalements.' },
    'based_on_solved_reports': { arabic: 'بناءً على حل {0} من أصل {1} بلاغ (بنسبة {2}%)', english: 'Based on {0} of {1} reports resolved ({2}%)', french: 'Basé sur {0} signalements résolus sur {1} ({2}%)' },
    'quality_of_life_rating': { arabic: 'تقييم جودة الحياة', english: 'Quality of Life Rating', french: 'Évaluation de la qualité de vie' },
    'quality_of_life_rating_desc': { arabic: 'يعكس هذا التقييم رضا المواطنين عن جودة الحياة في مدينتهم.', english: 'This rating reflects citizen satisfaction with the quality of life in their city.', french: 'Cette note reflète la satisfaction des citoyens quant à la qualité de vie dans leur ville.' },
    'based_on_citizen_reviews': { arabic: 'بناءً على تقييمات سكان المدينة', english: 'Based on the ratings of the city\'s residents', french: 'Basé sur les évaluations des résidents de la ville' },
    'number_of_reports': { arabic: 'إجمالي عدد البلاغات', english: 'Total Reports', french: 'Total des Signalements' },
    'number_of_reports_desc': { arabic: 'توزيع إجمالي عدد البلاغات حسب النوع في مدينة {0}.', english: 'Total distribution of reports by type in {0}.', french: 'Distribution totale des signalements par type à {0}.' },
    'trending_in_tunis': { arabic: 'الأكثر تداولا في تونس', english: 'Trending in Tunis', french: 'Tendances à Tunis' },


    // Rankings Page (now integrated into stats)
    'rankings': { arabic: 'التصنيف', english: 'Rankings', french: 'Classements' },
    'rankings_page_desc': { arabic: 'قارن أداء المدن بناءً على المقاييس الرئيسية مثل سرعة الاستجابة وحل البلاغات.', english: 'Compare city performance based on key metrics like response speed and report resolution.', french: 'Comparez les performances des villes en fonction de métriques clés comme la vitesse de réponse et la résolution des rapports.' },
    'rankings_page_desc_citizen': { arabic: 'الترتيب يعتمد بشكل مباشر على تقييمات المواطنين لجودة الحياة في مدنهم.', english: 'Ranking is based directly on citizens\' quality of life ratings in their cities.', french: 'Le classement est basé directement sur les évaluations de la qualité de vie des citoyens dans leur villes.' },
    'table_rank': { arabic: 'الترتيب', english: 'Rank', french: 'Rang' },
    'table_city': { arabic: 'المدينة', english: 'City', french: 'Ville' },
    'table_performance': { arabic: 'مؤشر الأداء', english: 'Performance Score', french: 'Score de Performance' },
    'table_resolution_rate': { arabic: 'معدل الحل (%)', english: 'Resolution Rate (%)', french: 'Taux de Résolution (%)' },
    'table_citizen_rating': { arabic: 'تقييم المواطنين', english: 'Citizen Rating', french: 'Évaluation des citoyens' },
    'view_full_rankings': { arabic: 'عرض التصنيف الكامل', english: 'View Full Rankings', french: 'Voir le classement complet' },
    'city_rankings_title': { arabic: 'تصنيف جودة الحياة بالمدن', english: 'City Quality of Life Rankings', french: 'Classement de la qualité de vie des villes' },
    'rank_prefix': { arabic: 'المرتبة', english: 'Rank', french: 'Rang' },


    // Auth flow
    'login_required_title': { arabic: 'مطلوب تسجيل الدخول', english: 'Login Required', french: 'Connexion requise' },
    'login_required_desc': { arabic: 'يرجى تسجيل الدخول لتتمكن من التفاعل مع المنشورات.', english: 'Please log in to interact with posts.', french: 'Veuillez vous connecter pour interagir avec les publications.' },
    'account_access_denied_title': { arabic: 'صفحة خاصة بالأعضاء', english: 'Members Only Page', french: 'Page réservée aux membres' },
    'account_access_denied_desc': { arabic: 'يرجى تسجيل الدخول لعرض صفحة حسابك.', english: 'Please log in to view your account page.', french: 'Veuillez vous connecter pour voir votre page de compte.' },
    'posting_access_denied_title': { arabic: 'النشر متاح للأعضاء فقط', english: 'Posting is for Members Only', french: 'La publication est réservée aux membres' },
    'posting_access_denied_desc': { arabic: 'يرجى تسجيل الدخول أو إنشاء حساب لتتمكن من نشر البلاغات والأخبار.', english: 'Please log in or create an account to post reports and news.', french: 'Veuillez vous connecter ou créer un compte pour publier des rapports et des actualités.' },
    'notifications_access_denied_title': { arabic: 'الإشعارات خاصة بالأعضاء', english: 'Notifications for Members Only', french: 'Notifications pour les membres seulement' },
    'notifications_access_denied_desc': { arabic: 'يرجى تسجيل الدخول لعرض إشعاراتك.', english: 'Please log in to view your notifications.', french: 'Veuillez vous connecter pour voir vos notifications.' },
    
    // Admin Panel
    'admin_panel': { arabic: 'لوحة التحكم', english: 'Admin Panel', french: 'Panneau d\'administration' },
    'admin_access_denied_title': { arabic: 'الوصول مرفوض', english: 'Access Denied', french: 'Accès Refusé' },
    'admin_access_denied_desc': { arabic: 'هذه الصفحة مخصصة للمديرين فقط.', english: 'This page is for administrators only.', french: 'Cette page est réservée aux administrateurs.' },
    'admin_panel_desc_reports': { arabic: 'مراجعة ومعالجة البلاغات على المنشورات والحسابات للحفاظ على مجتمع آمن.', english: 'Review and process reports on posts and accounts to maintain a safe community.', french: 'Examinez et traitez les signalements sur les publications et les comptes pour maintenir une communauté sûre.' },
    'reported_posts': { arabic: 'المنشورات المُبلغ عنها', english: 'Reported Posts', french: 'Publications signalées' },
    'reported_users': { arabic: 'المستخدمون المُبلغ عنهم', english: 'Reported Users', french: 'Utilisateurs signalés' },
    'table_report_content': { arabic: 'محتوى المنشور', english: 'Post Content', french: 'Contenu de la publication' },
    'table_user': { arabic: 'المستخدم', english: 'User', french: 'Utilisateur' },
    'table_report_reason': { arabic: 'سبب البلاغ', english: 'Reason for Report', french: 'Motif du signalement' },
    'table_actions': { arabic: 'الإجراءات', english: 'Actions', french: 'Actions' },
    'report_dismissed_success': { arabic: 'تم تجاهل البلاغ بنجاح', english: 'Report dismissed successfully', french: 'Signalement ignoré avec succès' },
    'post_deleted_success': { arabic: 'تم حذف المنشور بنجاح', english: 'Post deleted successfully', french: 'Publication supprimée avec succès' },
    'user_deleted_success': { arabic: 'تم حذف المستخدم بنجاح', english: 'User deleted successfully', french: 'Utilisateur supprimé avec succès' },
    'table_account_type': { arabic: 'نوع الحساب', english: 'Account Type', french: 'Type de compte' },
    'premium_account': { arabic: 'حساب مميز', english: 'Premium Account', french: 'Compte Premium' },
    'regular_account': { arabic: 'حساب عادي', english: 'Regular Account', french: 'Compte standard' },
    'cannot_delete_self': { arabic: 'لا يمكنك حذف حساب المدير الخاص بك.', english: 'You cannot delete your own admin account.', french: 'Vous ne pouvez pas supprimer votre propre compte administrateur.' },
    'no_reported_posts': { arabic: 'لا توجد منشورات مُبلغ عنها حالياً.', english: 'There are no reported posts currently.', french: 'Il n\'y a aucune publication signalée actuellement.' },
    'no_reported_users': { arabic: 'لا توجد حسابات مُبلغ عنها حالياً.', english: 'There are no reported accounts currently.', french: 'Il n\'y a aucun compte signalé actuellement.' },

    // AI Related (Shared)
    'category': { arabic: 'التصنيف', english: 'Category', french: 'Catégorie' },
    'priority': { arabic: 'الأهمية', english: 'Priority', french: 'Priorité' },
    'summary': { arabic: 'الملخص', english: 'Summary', french: 'Résumé' },
    'priority_high': { arabic: 'عالية', english: 'High', french: 'Élevée' },
    'priority_medium': { arabic: 'متوسطة', english: 'Medium', french: 'Moyenne' },
    'priority_low': { arabic: 'منخفضة', english: 'Low', french: 'Faible' },
    'premium_feature_title': { arabic: 'ميزة للحسابات المميزة', english: 'Premium Feature', french: 'Fonctionnalité Premium' },
    'premium_feature_desc': { arabic: 'هذه الميزة متاحة فقط للمستخدمين المميزين. يرجى الترقية للوصول.', english: 'This feature is available only for premium users. Please upgrade to access.', french: 'Cette fonctionnalité est disponible uniquement pour les utilisateurs premium. Veuillez mettre à niveau pour y accéder.' },
    
    // Map Page
    'map': { arabic: 'الخريطة', english: 'Map', french: 'Carte' },
    'interactive_map': { arabic: 'الخريطة التفاعلية', english: 'Interactive Map', french: 'Carte interactive' },
    'interactive_map_desc': { arabic: 'تصفح البلاغات والأخبار مباشرة على الخريطة.', english: 'Browse reports and news directly on the map.', french: 'Parcourez les rapports et les actualités directement sur la carte.' },
    'map_for_city': { arabic: 'خريطة مدينة {0}', english: 'Map for {0}', french: 'Carte de {0}' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('arabic');

  useEffect(() => {
    // On mount, check local storage
    const storedLanguage = localStorage.getItem('language') as Language | null;
    if (storedLanguage && ['arabic', 'english', 'french'].includes(storedLanguage)) {
      setLanguage(storedLanguage);
    } else {
      // Set default
      setLanguage('arabic');
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    // document.documentElement.dir = lang === 'arabic' ? 'rtl' : 'ltr';
  };

  const t = (key: string, ...args: (string | number)[]): string => {
    let translation = translations[key]?.[language] || key;
    if (args.length) {
      args.forEach((arg, i) => {
        translation = translation.replace(`{${i}}`, String(arg));
      });
    }
    return translation;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
