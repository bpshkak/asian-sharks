const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls = {
  get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
};
const CATS=['Курьер','Официант','Репетитор','Дизайн','IT','SMM','Промоутер','Перевод','Склад','Другое'];
const CAT_EN=['Courier','Waiter','Tutor','Design','IT','SMM','Promoter','Translation','Warehouse','Other'];
const catLabel=c=>currentLang==='en'?CAT_EN[CATS.indexOf(c)]||c:c;
const NAME_EN={
  'Айдана К.':'Aidana K.','Бексултан Т.':'Beksultan T.','Элина М.':'Elina M.',
  'Алия М.':'Aliya M.','Дана С.':'Dana S.','Марат К.':'Marat K.',
  'Сабина А.':'Sabina A.','Нурлан Б.':'Nurlan B.','Аида Т.':'Aida T.',
  'Аскар Ж.':'Askar J.','тимур':'Timur'
};
const nameLabel=name=>currentLang==='en'?NAME_EN[name]||name:name;
const EN_TEXT={
  'Вход':'Sign in','С возвращением':'Welcome back','Войдите, чтобы продолжить работу в Kairos.':'Sign in to continue with Kairos.','Забыли пароль?':'Forgot password?','Создайте аккаунт':'Create an account','KAIROS · АВТОМАТИЗАЦИЯ БИЗНЕСА':'KAIROS · BUSINESS AUTOMATION','Верните время.':'Get your time back.','Автоматизируйте остальное.':'Automate the rest.','Процессы, которые работают сами — пока вы занимаетесь главным.':'Processes that run themselves while you focus on what matters.','Показать пароль':'Show password','Kairos — на сайт':'Kairos — back to site','Опишите проблему со входом — поддержка поможет восстановить доступ':'Describe the sign-in problem and support will help you restore access',
  'Настройки':'Settings','Тема':'Theme','Тёмная':'Dark','Светлая':'Light','Язык':'Language',
  'Войти':'Sign in','Регистрация':'Sign up','Выйти':'Sign out','Личный кабинет':'Profile',
  'Главная':'Home','О нас':'About','Портфолио':'Portfolio','Правила':'Rules','Вакансии':'Jobs',
  'Дедлайны':'Deadlines','Вопросы и ответы':'FAQ','Техподдержка':'Support','Добавить вакансию':'Post a job',
  'Найти вакансию':'Find a job','Посмотреть исполнителей':'Browse talents',
  'Найди':'Find','работу,':'work','которая подходит твоей жизни':'that fits your life',
  'Проверенные предложения, гибкий график и первые шаги в профессии.':'Verified opportunities, flexible schedules and first steps in your profession.',
  'О ПЛАТФОРМЕ':'ABOUT THE PLATFORM','Помогаем студентам находить первые возможности, а компаниям — молодых специалистов.':'We help students find first opportunities and companies find young specialists.',
  'НАША ЦЕЛЬ':'OUR GOAL','Работа, которая растёт вместе с тобой':'Work that grows with you','Собираем подработки, стажировки и проектные задачи в одном понятном месте.':'We bring part-time work, internships and project tasks into one clear place.',
  'НАШ ПОДХОД':'OUR APPROACH','Понятно обеим сторонам':'Clear to both sides','Условия и оплата видны до отклика, а задачи описаны без лишних формальностей.':'Terms and pay are visible before applying, with clear task descriptions.',
  'ДЛЯ СТУДЕНТОВ':'FOR STUDENTS','Первый опыт без лишних барьеров':'First experience without unnecessary barriers','Находите гибкие задачи, откликайтесь и собирайте портфолио с реальными проектами.':'Find flexible tasks, apply and build a portfolio with real projects.',
  'ДЛЯ РАБОТОДАТЕЛЕЙ':'FOR EMPLOYERS','Молодые специалисты рядом':'Young specialists nearby','Публикуйте понятные вакансии и находите мотивированных студентов для конкретных задач.':'Post clear jobs and find motivated students for specific tasks.',
  'ПРОЗРАЧНОСТЬ':'TRANSPARENCY','Условия до начала работы':'Terms before work starts','Оплата, график и описание доступны заранее, чтобы обе стороны принимали решение осознанно.':'Pay, schedule and description are available in advance for informed decisions.',
  'РАЗВИТИЕ':'GROWTH','Опыт, который становится карьерой':'Experience that becomes a career','Небольшие проекты помогают проверить навыки, получить отзыв и перейти к более серьёзной работе.':'Small projects help test skills, receive feedback and move toward larger work.',
  'МЫ НА СВЯЗИ':'LET’S TALK',
  'Подработка и задачи с понятными условиями.':'Part-time work and tasks with clear terms.',
  'Поиск по названию или описанию':'Search by title or description','Сначала новые':'Newest first','По оплате':'By pay',
  'ЛЮДИ И ИХ РАБОТЫ':'PEOPLE AND THEIR WORK','Знакомьтесь со студентами, их навыками и выполненными проектами.':'Meet students, their skills and completed projects.',
  'Имя или навык':'Name or skill','По рейтингу':'By rating','По числу работ':'By number of works',
  'КАК ЧИТАТЬ ПОРТФОЛИО':'HOW TO READ PORTFOLIOS','Что такое портфолио студента':'What a student portfolio is',
  'Портфолио показывает реальные проекты, навыки и отзывы. Здесь можно только искать и просматривать студентов — редактировать данные может администратор.':'Portfolios show real projects, skills and reviews. You can search and view students; only an administrator can edit them.',
  'Проекты':'Projects','Каждая карточка описывает выполненную работу: название, задачу и полученный результат.':'Each card describes completed work: title, task and result.',
  'Навыки':'Skills','Цветные метки помогают быстро понять, какие инструменты использовал студент.':'Colored tags quickly show the tools a student used.',
  'Отзывы':'Reviews','Оценки оставляют работодатели, которые уже получили отклик от этого студента.':'Ratings are given by employers who received an application from this student.',
  'ДЛЯ КОМПАНИЙ И ЗАКАЗЧИКОВ':'FOR COMPANIES AND CLIENTS','Опишите задачу, укажите график и оплату. Студенты смогут откликнуться напрямую.':'Describe the task, schedule and pay. Students can apply directly.',
  'ПУБЛИКАЦИЯ':'PUBLISHING','Найдите подходящего исполнителя':'Find the right specialist','Добавьте название, категорию, оплату и короткое описание. Вакансия появится в общей ленте и будет доступна для поиска.':'Add a title, category, pay and short description. The job will appear in the public feed and search.',
  'Создать вакансию':'Create a job','ПЕРЕД ПУБЛИКАЦИЕЙ':'BEFORE PUBLISHING','Что подготовить':'What to prepare',
  'Чёткий список задач и требований':'Clear tasks and requirements','График, формат и место работы':'Schedule, format and location','Размер оплаты и сроки':'Pay and deadlines','Контактное лицо или аккаунт работодателя':'Contact person or employer account',
  'Направления':'Categories','Выберите сферу, чтобы увидеть подходящие предложения.':'Choose a category to see relevant opportunities.',
  'АКТУАЛЬНОЕ':'LATEST','Новые вакансии':'New jobs','Все вакансии':'All jobs','Найти вакансии':'Search jobs',
  'Профессия или задача':'Profession or task','Все категории':'All categories',
  'КАК ЭТО РАБОТАЕТ':'HOW IT WORKS','От поиска до отклика — за три шага':'From search to application in three steps',
  'Выберите направление':'Choose a category','Сузьте поиск до того, что вам интересно.':'Narrow the search to what interests you.',
  'Изучите условия':'Review the details','Сразу увидите оплату, график и описание.':'See pay, schedule and description immediately.',
  'Откликнитесь':'Apply','Войдите в аккаунт и отправьте отклик.':'Sign in and send your application.',
  'Пароль (от 6 символов)':'Password (6+ characters)','Дата рождения (нужно 17+)':'Date of birth (17+)',
  'Номер ID-карты':'ID card number','Фото ID-карты':'ID card photo','Мне есть 17 лет, данные верны':'I am 17+, my details are correct',
  'Создать аккаунт':'Create account','Нет аккаунта?':'No account?','Зарегистрироваться':'Sign up',
  'Кто вы?':'Who are you?','Студент':'Student','Ищу работу и откликаюсь, 17+':'Looking for work, 17+',
  'Регистрация студента':'Student sign up','Регистрация работодателя':'Employer sign up','Регистрация администратора':'Administrator sign up',
  'Работодатель':'Employer','Размещаю вакансии и отзывы':'Post jobs and reviews','Уже есть аккаунт?':'Already have an account?',
  'Имя и фамилия':'Full name','Название компании или ваше имя':'Company name or your name','Основная категория':'Main category',
  'Выбрать основную категорию':'Choose main category','Пароль':'Password','Имя администратора':'Administrator name',
  'вакансий':'jobs','студентов':'students','компаний':'companies','лет минимум':'minimum age',
  'Вакансий пока нет.':'No jobs yet.','Ничего не найдено. Выберите другую категорию.':'Nothing found. Choose another category.',
  'Никого не нашли.':'No one found.'
};
Object.assign(EN_TEXT,{
  'Тема и язык':'Theme and language',
  'Меню':'Menu','Закрыть':'Close','Основная навигация':'Main navigation','Социальные сети Kairos':'Kairos social networks',
  'сейчас':'now','Привет! Сможете выйти в субботу?':'Hi! Can you work on Saturday?',
  'Да, с 10:00':'Yes, from 10:00','отклики':'applications','Ожидают':'Pending','Приняты':'Accepted','Отклонены':'Rejected',
  'Новая вакансия':'New job','Помощник SMM-менеджера · 15000 сом/мес':'SMM assistant · 15000 som/month',
  'Модерация':'Moderation','1–3 дня':'1–3 days','Вакансия проверяется перед публикацией':'The job is checked before publishing',
  'Выбрать категорию':'Choose category','Категории вакансий':'Job categories','Порядок сортировки':'Sort order',
  'Порядок сортировки портфолио':'Portfolio sort order','Основная категория':'Main category',
  'От 6 до 14 букв и цифр':'6–14 letters and digits',
  'например, 3000 сом/день':'e.g. 3000 som/day','Например, IT специалист':'e.g. IT specialist',
  'Например, Лендинг или веб-система':'e.g. Landing page or web system','Напишите сообщение':'Write a message','Короткий отзыв':'Short review',
  'Название':'Title','Категория':'Category','Оплата':'Pay','Описание':'Description','Опубликовать':'Publish',
  'Контейнер портфолио':'Portfolio container','Название проекта':'Project title','Ссылка (необязательно)':'Link (optional)',
  'Навыки и цвета':'Skills and colors','+ Навык':'+ Skill','Добавить в портфолио':'Add to portfolio',
  'как работодатель, чтобы оценить':'as an employer to leave a rating',
  'Новая вакансия':'New job','Портфолио':'Portfolio','Отзывов нет.':'No reviews.',
  'Пока пусто.':'Empty for now.','Оставить оценку':'Leave a rating','Оценить':'Rate',
  'Войти как работодатель, чтобы оценить':'Sign in as an employer to rate',
  'Оставить отзыв можно только студенту, который откликнулся на вашу вакансию.':'Only a student who applied to your job can receive a review.',
  'Отзывы оставляют только работодатели.':'Only employers can leave reviews.',
  'Чаты':'Chats','Отправить':'Send','Начните разговор первым сообщением.':'Start the conversation.',
  'Включить светлую тему':'Switch to light theme','Включить тёмную тему':'Switch to dark theme',
  'ПОНЯТНО И БЕЗОПАСНО':'CLEAR AND SAFE','Общие принципы для комфортной работы на платформе.':'Common principles for comfortable work on the platform.',
  'Откликайтесь честно и вовремя':'Apply honestly and on time','Публикуйте понятные вакансии':'Publish clear jobs',
  'Будьте уважительны и конкретны':'Be respectful and specific','Защищайте аккаунт и данные':'Protect your account and data',
  'Указывайте достоверные данные и реальное портфолио.':'Use accurate details and a real portfolio.',
  'Проверяйте оплату, график и срок до отклика.':'Check pay, schedule and deadline before applying.',
  'Согласовывайте изменения объёма до начала работы.':'Agree on scope changes before starting.',
  'Сообщайте о задержке до установленного дедлайна.':'Report delays before the agreed deadline.',
  'Опишите задачу, результат, срок и формат работы.':'Describe the task, result, deadline and work format.',
  'Укажите оплату или понятный порядок её согласования.':'State pay or a clear agreement process.',
  'Не запрашивайте пароли, коды и лишние документы.':'Do not request passwords, codes or unnecessary documents.',
  'Не требуйте бесплатных тестовых задач без согласования.':'Do not request unpaid test tasks without agreement.',
  'Отвечайте в чате по существу и без давления.':'Reply in chat clearly and without pressure.',
  'Фиксируйте договорённости в переписке.':'Keep agreements in writing.',
  'Оставляйте отзыв только после реального сотрудничества.':'Leave a review only after real collaboration.',
  'Не публикуйте персональные данные и оскорбления.':'Do not publish personal data or insults.',
  'Не передавайте пароль или код подтверждения.':'Never share your password or confirmation code.',
  'Проверяйте реквизиты перед переводом оплаты.':'Check payment details before transferring money.',
  'Не переходите по подозрительным ссылкам.':'Do not open suspicious links.',
  'Сообщайте о мошенничестве через техподдержку.':'Report fraud through support.',
  'ВАЖНЫЕ ДАТЫ':'IMPORTANT DATES','Проверяйте сроки до отклика, начала работы и сдачи проекта.':'Check deadlines for applying, starting work and submitting a project.',
  '01 · ОТКЛИК':'01 · APPLICATION','До закрытия вакансии':'Before the job closes','До начала работы':'Before work starts',
  '02 · СОГЛАСОВАНИЕ':'02 · AGREEMENT','03 · ПЕРВЫЙ ЭТАП':'03 · FIRST STAGE','До промежуточной сдачи':'Before the interim submission',
  '04 · ИСПРАВЛЕНИЯ':'04 · REVISIONS','До финального срока':'Before the final deadline','05 · СДАЧА':'05 · DELIVERY',
  'До даты завершения':'Before the completion date','06 · ПРОВЕРКА':'06 · REVIEW','До подтверждения работодателя':'Before employer approval',
  '07 · ОПЛАТА':'07 · PAYMENT','До договорённой даты':'Before the agreed date','08 · ЗАВЕРШЕНИЕ':'08 · COMPLETION',
  'Отклик отправьте до указанной даты.':'Submit your application by the stated date.',
  'После закрытия новые отклики не принимаются.':'No new applications are accepted after closing.',
  'Не откликайтесь без проверки условий.':'Do not apply without checking the terms.',
  'Подтвердите график и формат связи.':'Confirm the schedule and communication format.',
  'Зафиксируйте оплату и объём задачи.':'Confirm pay and task scope.',
  'Согласуйте, кто принимает результат.':'Agree on who accepts the result.',
  'Назначьте дату первого результата.':'Set a date for the first result.',
  'Покажите часть работы для проверки.':'Show part of the work for review.',
  'Сообщите о рисках до дедлайна.':'Report risks before the deadline.',
  'Передайте правки до согласованной даты.':'Submit revisions by the agreed date.',
  'Уточните, какие изменения обязательны.':'Clarify which changes are required.',
  'Поздние правки согласуйте отдельно.':'Agree on late revisions separately.',
  'Передайте готовые файлы и описание.':'Submit the finished files and description.',
  'Проверьте ссылки и формат.':'Check links and format.',
  'Не оставляйте сдачу на последний час.':'Do not leave submission until the last moment.',
  'Работодатель проверяет результат.':'The employer reviews the result.',
  'Сообщает о принятии или правках.':'The employer confirms acceptance or requests revisions.',
  'Срок проверки фиксируется заранее.':'The review period is agreed in advance.',
  'Способ оплаты согласуйте до начала.':'Agree on payment method before starting.',
  'Фиксируйте дату перевода.':'Confirm the transfer date.',
  'При задержке сообщайте в чате.':'Report delays in chat.',
  'После сдачи подтвердите результат.':'Confirm the result after submission.',
  'Работодатель завершает работу.':'The employer completes the work.',
  'После этого вакансия исчезает из ленты.':'The job then disappears from the feed.',
  'Короткие ответы на частые вопросы студентов и работодателей.':'Short answers to common questions from students and employers.',
  'Поиск, отклики и портфолио':'Search, applications and portfolios','Ответы о том, как находить работу и представлять свои навыки.':'Answers about finding work and presenting your skills.',
  'С какого возраста можно работать?':'From what age can I work?','Регистрация доступна с 17 лет. Нужны достоверные данные и фото ID-карты.':'Registration is available from age 17. Accurate details and an ID-card photo are required.',
  'Как откликнуться на вакансию?':'How do I apply for a job?','Откройте вакансию, проверьте условия и нажмите «Откликнуться» в аккаунте студента.':'Open a job, check the terms and click “Apply” in your student account.',
  'Почему нельзя откликнуться работодателю?':'Why can’t an employer apply?','Откликаться могут только студенты. Работодатель публикует вакансии и общается со студентами.':'Only students can apply. Employers publish jobs and communicate with students.',
  'Что делать после выполнения работы?':'What happens after completing the work?','Передайте результат, получите подтверждение и дождитесь завершения вакансии работодателем.':'Submit the result, receive confirmation and wait for the employer to close the job.',
  'Кто может оставлять отзывы?':'Who can leave reviews?','Только работодатели, у которых студент откликнулся на одну из их вакансий.':'Only employers whose job a student applied to.',
  'Можно ли редактировать портфолио?':'Can I edit my portfolio?','Нет. Портфолио управляет администратор, а студент может только просматривать проекты.':'No. An administrator manages portfolios; a student can only view projects.',
  'Как связаться с работодателем?':'How do I contact an employer?','В личном кабинете откройте «Чаты» и выберите доступного работодателя.':'Open “Chats” in your profile and select an available employer.',
  'Вакансии, отклики и завершение':'Jobs, applications and completion','Ответы о публикации задач и работе со студентами.':'Answers about publishing tasks and working with students.',
  'Кто может публиковать вакансии?':'Who can publish jobs?','Только аккаунт работодателя. После входа доступна кнопка «Добавить вакансию».':'Only an employer account. The “Post a job” button becomes available after sign-in.',
  'Почему вакансия не появляется сразу?':'Why is a job not published immediately?','Новая вакансия проходит модерацию. Обычно решение занимает от 1 до 3 дней.':'A new job is moderated. The decision usually takes 1–3 days.',
  'Можно ли изменить опубликованную вакансию?':'Can I edit a published job?','Редактирование не предусмотрено. Удалите старую вакансию и создайте новую.':'Editing is not available. Delete the old job and create a new one.',
  'Что делать при отклонении?':'What if a job is rejected?','Проверьте описание, оплату и условия, затем отправьте исправленную вакансию заново.':'Check the description, pay and terms, then submit a corrected job.',
  'Как узнать, кто откликнулся?':'How do I see applicants?','Список откликнувшихся студентов доступен в личном кабинете работодателя.':'Applicants are listed in the employer profile.',
  'Как завершить вакансию?':'How do I close a job?','Нажмите «Завершить работу» в своём кабинете. Вакансия исчезнет из общей ленты.':'Click “Complete work” in your profile. The job disappears from the public feed.',
  'Как добавить проект в портфолио?':'How do I add a portfolio project?','Это делает администратор: выбирает студента, контейнер, проект, описание и навыки.':'An administrator selects the student, container, project, description and skills.',
  'АККАУНТ И БЕЗОПАСНОСТЬ':'ACCOUNT AND SECURITY','Вход, чаты и поддержка':'Sign-in, chats and support','Ответы о доступе, защите данных и обращениях в поддержку.':'Answers about access, data protection and support requests.',
  'Как работают чаты?':'How do chats work?','Студенты общаются только с работодателями, а работодатели — только со студентами.':'Students chat only with employers, and employers chat only with students.',
  'Как изменить тему сайта?':'How do I change the theme?','Нажмите кнопку с луной или солнцем в верхней панели. Тема сохраняется.':'Open Settings and switch the theme. Your choice is saved.',
  'Что делать при проблеме с входом?':'What if sign-in fails?','Проверьте email и пароль. Если аккаунт заблокирован, обратитесь в техподдержку.':'Check your email and password. If the account is blocked, contact support.',
  'Как отправить запрос в техподдержку?':'How do I send a support request?','Укажите email, тему и сообщение в разделе «Техподдержка». Запрос сохранится в админской почте.':'Enter your email, topic and message in Support. The request is saved for administrators.',
  'Безопасно ли передавать документы?':'Is it safe to share documents?','Передавайте только необходимые данные и не сообщайте пароли или коды подтверждения.':'Share only necessary data and never send passwords or confirmation codes.',
  'Почему аккаунт может быть заблокирован?':'Why can an account be blocked?','За нарушения правил, ложные данные или подозрительные действия. Решение можно оспорить через поддержку.':'For rule violations, false details or suspicious activity. Dispute the decision through support.',
  'ПОМОЩЬ И ОБРАЩЕНИЯ':'HELP AND REQUESTS','Опишите проблему, и запрос сохранится в локальной истории поддержки.':'Describe the problem and the request will be saved in local support history.',
  'БЫСТРАЯ ПОМОЩЬ':'QUICK HELP','Не можете войти?':'Can’t sign in?','Проверьте email и пароль. Если аккаунт ещё не создан, используйте регистрацию нужной роли.':'Check your email and password. If there is no account, sign up for the correct role.',
  'ОБРАЩЕНИЕ':'REQUEST','Сообщить о проблеме':'Report a problem','Тема':'Theme','Вход и регистрация':'Sign-in and registration',
  'Вакансии и отклики':'Jobs and applications','Чаты и сообщения':'Chats and messages','Другое':'Other','Сообщение':'Message','Отправить запрос':'Send request',
  'Личный кабинет':'Profile','Войдите, чтобы продолжить.':'Sign in to continue.',
  'Моё портфолио':'My portfolio','Мои отклики':'My applications','Отзывы обо мне':'Reviews about me',
  'Администратор добавит проекты в ваше портфолио.':'An administrator will add projects to your portfolio.',
  'Откликов пока нет. Загляните в вакансии.':'No applications yet. Browse jobs.',
  'Отзывов пока нет.':'No reviews yet.',
  'Мои вакансии':'My jobs','Опубликуйте первую вакансию.':'Publish your first job.',
  'Вакансии на модерации':'Jobs awaiting moderation','Почта техподдержки':'Support inbox','Пользователи':'Users',
  'Управление портфолио':'Portfolio management','Добавить портфолио':'Add portfolio',
  'Чаты':'Chats','Только с работодателями':'Only with employers','Только со студентами':'Only with students',
  'Условия работы':'Work conditions','Правила для вашей роли':'Rules for your role','Документы':'Documents','Что можно и нельзя':'Allowed and prohibited',
  'Почта откликов':'Application inbox','Новых откликов пока нет.':'No new applications yet.',
  'Ожидайте проверки от 1 до 3 дней. До принятия решения вакансия не отображается в общей ленте.':'Allow 1–3 days for review. The job remains hidden from the public feed until approved.',
  'Открыть профиль':'Open profile','Принять':'Accept','Отклонить':'Reject','Открыть чат':'Open chat',
  'На модерации':'Awaiting moderation','Новых вакансий для проверки нет.':'No new jobs to review.',
  'Новых обращений нет.':'No new requests.','Активен':'Active','Заблокирован':'Blocked','Разбанить':'Unblock','Забанить':'Block','Отменить решение':'Cancel decision',
  'Принято':'Accepted','Отклонено':'Rejected','Решение отменено':'Decision cancelled','Ожидает ответа':'Awaiting reply',
  'Проверка пройдена':'Verified','на проверке':'Pending review','проверка пройдена':'Verified',
  'Завершить работу':'Complete work','Удалить':'Delete','Пока нет доступных собеседников.':'No available contacts yet.',
  'Разговоры только с работодателями':'Chats only with employers','Разговоры только со студентами':'Chats only with students',
  'Правила для студентов':'Rules for students','Правила для работодателей':'Rules for employers',
  'Что можно и нельзя студенту':'Allowed and prohibited for students','Что можно и нельзя работодателю':'Allowed and prohibited for employers',
  'Можно':'Allowed','Нельзя':'Prohibited','Передавать согласованные файлы и результаты.':'Share agreed files and results.',
  'Уточнять объём и дедлайн в чате.':'Clarify scope and deadline in chat.',
  'Использовать достоверные данные профиля.':'Use accurate profile details.',
  'Передавать пароли и коды подтверждения.':'Share passwords and confirmation codes.',
  'Фальсифицировать документы или портфолио.':'Falsify documents or portfolio.',
  'Принимать оплату за работу вне согласованных условий.':'Accept payment outside agreed terms.',
  'Публиковать вакансии с ясными условиями.':'Publish jobs with clear terms.',
  'Просматривать отклики и оставлять отзывы.':'View applications and leave reviews.',
  'Запрашивать данные, необходимые для задачи.':'Request data needed for the task.',
  'Запрашивать пароли и коды подтверждения.':'Request passwords and confirmation codes.',
  'Требовать личные документы без обоснования.':'Request personal documents without justification.',
  'Предлагать незаконные или опасные задачи.':'Offer illegal or dangerous tasks.',
  'Чаты доступны студентам и работодателям':'Chats are available to students and employers',
  'Войдите как студент или работодатель':'Sign in as a student or employer',
  'Размещать вакансии могут работодатели':'Only employers can publish jobs',
  'Публиковать вакансии могут работодатели':'Only employers can publish jobs',
  'Откликаться могут только студенты':'Only students can apply',
  'Вы вышли':'Signed out','Вы вошли':'Signed in','Аккаунт создан':'Account created','Отклик отправлен':'Application sent',
  'Оценка сохранена':'Rating saved','Портфолио добавлено':'Portfolio added','Вакансия отправлена на модерацию: ожидание 1–3 дня':'Job submitted for moderation: 1–3 days',
  'Сообщение отправлено':'Message sent','Запрос поддержки сохранён':'Support request saved',
  'Кандидат принят':'Candidate accepted','Кандидат отклонён':'Candidate rejected',
  'Работа завершена и удалена из общей ленты':'Work completed and removed from the public feed',
  'Вакансия принята':'Job accepted','Вакансия отклонена':'Job rejected','Пользователь заблокирован':'User blocked','Пользователь разблокирован':'User unblocked',
  'Решение отменено':'Decision cancelled','Обращение обработано':'Request processed','Вакансия отправлена':'Job submitted',
  'Сначала зарегистрируйте студента':'Register a student first','Этот email уже занят. Войдите в аккаунт.':'This email is already in use. Sign in.',
  'Регистрация доступна только с 17 лет.':'Registration is available from age 17.',
  'Загрузите фото ID-карты.':'Upload an ID-card photo.',
  'Регистрация администратора недоступна.':'Administrator registration is unavailable.',
  'Портфолио добавляет только администратор':'Only an administrator can add portfolio items',
  'Удалять портфолио может только администратор':'Only an administrator can delete portfolio items',
  'Модерация доступна администратору':'Moderation is available to administrators',
  'Управление пользователями доступно администратору':'User management is available to administrators',
  'Inbox доступен администратору':'Inbox is available to administrators',
  'Решение доступно только работодателю вакансии':'Only the employer who posted this job can decide',
  'Завершить работу может только её работодатель':'Only the employer who posted this job can complete it'
});
let currentLang=ls.get('sj_lang','ru');
const originalText=new WeakMap();
const originalAttrs=new WeakMap();
const translateText=text=>currentLang==='en'?EN_TEXT[text]||text:text;
function applyLanguage(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const nodes=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(node=>{
    if(!originalText.has(node))originalText.set(node,node.nodeValue);
    const original=originalText.get(node);
    const trimmed=original.trim();
    if(!trimmed)return;
    const replacement=translateText(trimmed);
    node.nodeValue=original.replace(trimmed,replacement);
  });
  document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(element=>{
    if(!originalAttrs.has(element))originalAttrs.set(element,{});
    const originals=originalAttrs.get(element);
    ['placeholder','aria-label','title'].forEach(attribute=>{
      if(!element.hasAttribute(attribute))return;
      if(!originals[attribute])originals[attribute]=element.getAttribute(attribute);
      element.setAttribute(attribute,translateText(originals[attribute]));
    });
  });
  document.documentElement.lang=currentLang;
}
function setLanguage(lang){
  currentLang=lang==='en'?'en':'ru';ls.set('sj_lang',currentLang);
  applyLanguage();
  document.querySelectorAll('[data-lang]').forEach(button=>button.classList.toggle('is-active',button.dataset.lang===currentLang));
  if($('#settingsThemeValue'))$('#settingsThemeValue').textContent=currentLang==='en'?(document.documentElement.dataset.theme==='dark'?'Dark':'Light'):(document.documentElement.dataset.theme==='dark'?'Тёмная':'Светлая');
  renderAuth();
  const activeView=document.querySelector('.view:not([hidden])');
  if(activeView){
    const titles=currentLang==='en'?{home:'Home',about:'About',portfolio:'Portfolio',rules:'Rules',jobs:'Jobs',deadline:'Deadlines',faq:'FAQ',support:'Support',publish:'Post a job',profile:'Profile'}:{home:'Главная',about:'О нас',portfolio:'Портфолио',rules:'Правила',jobs:'Вакансии',deadline:'Дедлайны',faq:'Вопросы и ответы',support:'Техподдержка',publish:'Добавить вакансию',profile:'Личный кабинет'};
    document.title=`${titles[activeView.id]||'Kairos'} — Kairos`;
  }
  if(!$('#home').hidden)renderHome();
  if(!$('#jobs').hidden)renderJobs();
  if(!$('#portfolio').hidden)renderTalents();
  if(!$('#profile').hidden)renderProfile();
}
const SKILL_PALETTE=['#F97316','#2563EB','#22C55E','#A855F7','#EAB308','#EF4444','#06B6D4','#EC4899'];
const MIN_AGE=17;
const seedPortfolioUsers=[
  {id:'u4',role:'worker',name:'Алия М.',cat:'SMM',bio:'Создаю контент-планы, сторис и короткие тексты для социальных сетей.',portfolio:[
    {container:'SMM специалист',t:'Контент-план для кофейни',d:'30 дней контента, сценарии сторис и подбор визуала.',l:'',skills:[{name:'SMM',color:'#2563EB'},{name:'Copywriting',color:'#A855F7'}]},
    {container:'SMM специалист',t:'Запуск аккаунта студии',d:'Оформление профиля, 12 постов и первые рекламные креативы.',l:'',skills:[{name:'Canva',color:'#06B6D4'}]}
  ],ratings:[{by:'Кофейня Zerno',s:5,t:'Контент вышел вовремя и без правок'},{by:'Студия Pixel',s:4,t:'Хороший результат для первого проекта'}]},
  {id:'u5',role:'worker',name:'Дана С.',cat:'Дизайн',bio:'Дизайнер интерфейсов и презентаций. Люблю аккуратные системы и понятные макеты.',portfolio:[
    {container:'UX/UI дизайнер',t:'Мобильное приложение для курсов',d:'Прототип 8 экранов и адаптивная дизайн-система.',l:'',skills:[{name:'Figma',color:'#F97316'},{name:'UI',color:'#2563EB'}]},
    {container:'UX/UI дизайнер',t:'Презентация для стартапа',d:'12 слайдов с инфографикой и единым визуальным стилем.',l:'',skills:[{name:'Presentation',color:'#A855F7'}]}
  ],ratings:[{by:'Canva',s:5,t:'Очень точная работа с визуальным стилем'},{by:'Студия Pixel',s:5,t:'Аккуратно, быстро и с хорошей логикой'}]},
  {id:'u6',role:'worker',name:'Марат К.',cat:'IT',bio:'Frontend-студент: HTML, CSS, JavaScript и простые интерфейсы.',portfolio:[
    {container:'IT специалист',t:'Адаптивный лендинг',d:'Верстка на HTML/CSS с мобильной адаптацией.',l:'',skills:[{name:'HTML',color:'#F97316'},{name:'CSS',color:'#2563EB'}]},
    {container:'IT специалист',t:'Интерактивный калькулятор',d:'Калькулятор на JavaScript с сохранением результатов.',l:'',skills:[{name:'JavaScript',color:'#EAB308'}]}
  ],ratings:[{by:'Google',s:4,t:'Верстка была стабильной и понятной'},{by:'Microsoft',s:4,t:'Хорошо справился с задачей'}]},
  {id:'u7',role:'worker',name:'Сабина А.',cat:'Репетитор',bio:'Репетитор английского для школьников. Готовлю к контрольным и устной части.',portfolio:[
    {container:'Репетитор',t:'Курс для A2',d:'8 онлайн-занятий с упражнениями и проверкой прогресса.',l:'',skills:[{name:'English',color:'#2563EB'},{name:'Speaking',color:'#22C55E'}]},
    {container:'Репетитор',t:'Подготовка к контрольной',d:'План занятий на 3 недели для ученика 8 класса.',l:'',skills:[{name:'Grammar',color:'#A855F7'}]}
  ],ratings:[{by:'Coursera',s:5,t:'Понятно объясняет и хорошо планирует занятия'},{by:'Duolingo',s:4,t:'Студентка ответственно готовилась'}]},
  {id:'u8',role:'worker',name:'Нурлан Б.',cat:'Курьер',bio:'Быстрый и аккуратный курьер. Есть велосипед и опыт работы по району.',portfolio:[
    {container:'Курьер',t:'Доставка 30 заказов',d:'Маршрут за смену, без задержек и повреждений.',l:'',skills:[{name:'Маршрут',color:'#22C55E'},{name:'Быстрая доставка',color:'#2563EB'}]},
    {container:'Курьер',t:'Развоз документов',d:'Срочная доставка 12 документов по центру города.',l:'',skills:[{name:'Точность',color:'#A855F7'}]}
  ],ratings:[{by:'Amazon',s:5,t:'Все доставки выполнены вовремя'},{by:'DHL',s:4,t:'Аккуратная работа с посылками'}]},
  {id:'u9',role:'worker',name:'Аида Т.',cat:'Перевод',bio:'Перевожу короткие тексты и интерфейсы с английского на русский.',portfolio:[
    {container:'Переводчик',t:'Перевод интерфейса',d:'42 строки интерфейса с единым терминологическим словарём.',l:'',skills:[{name:'English',color:'#2563EB'},{name:'Русский',color:'#EF4444'}]},
    {container:'Переводчик',t:'Субтитры для видео',d:'Перевод и тайм-код 10 коротких учебных видео.',l:'',skills:[{name:'Subtitles',color:'#A855F7'}]}
  ],ratings:[{by:'Meta',s:5,t:'Точный и естественный перевод'},{by:'Coursera',s:4,t:'Хорошая работа с терминологией'}]},
  {id:'u10',role:'worker',name:'Аскар Ж.',cat:'Официант',bio:'Опыт работы в зале и на мероприятиях. Спокойный, внимательный и пунктуальный.',portfolio:[
    {container:'Официант',t:'Сервис на фестивале',d:'Обслуживание гостей за две смены без жалоб.',l:'',skills:[{name:'Сервис',color:'#22C55E'},{name:'Команда',color:'#2563EB'}]},
    {container:'Официант',t:'Помощь в кофейне',d:'Сервировка, выдача заказов и уборка зоны.',l:'',skills:[{name:'Быстрота',color:'#F97316'}]}
  ],ratings:[{by:'Starbucks',s:5,t:'Надёжный и внимательный сотрудник'},{by:'Мубарак',s:4,t:'Хорошо справился с сменой'}]}
];
const seedU=[
  {id:'u1',role:'worker',name:'Айдана К.',cat:'Дизайн',bio:'Студентка 2 курса. Логотипы и афиши.',portfolio:[{t:'Логотип кофейни',d:'Минималистичный знак и фирменные цвета.',l:''},{t:'Афиша концерта',d:'Печатный макет A3.',l:''}],ratings:[{by:'Кофейня Zerno',s:5,t:'Быстро и аккуратно'}]},
  {id:'u2',role:'worker',name:'Бексултан Т.',cat:'IT',bio:'Верстка и простые сайты на HTML/CSS/JS.',portfolio:[{t:'Лендинг для барбершопа',d:'Адаптивная вёрстка, 3 дня.',l:''}],ratings:[{by:'Студия Pixel',s:4,t:'Хорошо, сдал в срок'}]},
  {id:'u3',role:'worker',name:'Элина М.',cat:'Репетитор',bio:'Английский B2, готовлю к школьным экзаменам.',portfolio:[],ratings:[]},
  ...seedPortfolioUsers,
  {id:'e1',role:'employer',name:'Кофейня Zerno',company:'Кофейня Zerno',ratings:[]},
  {id:'e2',role:'employer',name:'Студия Pixel',company:'Студия Pixel',ratings:[]}
];
const day=n=>new Date(Date.now()-n*864e5).toISOString();
const seedJ=[
  {id:'j1',by:'e1',company:'Кофейня Zerno',title:'Бариста на выходные',cat:'Официант',pay:'от 3000 сом/день',desc:'Сб и вс, с 10:00 до 18:00. Обучим на месте.',date:day(1),apps:[],status:'approved',duration:'1 день',format:'На месте'},
  {id:'j2',by:'e2',company:'Студия Pixel',title:'Помощник SMM-менеджера',cat:'SMM',pay:'15000 сом/мес',desc:'Контент-план, сторис, 4 часа в день.',date:day(2),apps:[],status:'approved',duration:'1 месяц',format:'Удалённо'},
  {id:'j3',by:'e1',company:'Кофейня Zerno',title:'Курьер по району',cat:'Курьер',pay:'200 сом/заказ',desc:'Свободный график, свой велосипед или самокат.',date:day(4),apps:[],status:'approved',duration:'1 день',format:'На месте'},
  {id:'j4',by:'e2',company:'Студия Pixel',title:'Дизайн баннеров',cat:'Дизайн',pay:'по договорённости',desc:'5 баннеров для рекламы, макеты в Figma.',date:day(6),apps:[],status:'approved',duration:'1 неделя',format:'Удалённо'},
  {id:'j5',by:'e2',company:'Amazon',title:'Помощник курьера на 1 день',cat:'Курьер',pay:'1500 сом/день',desc:'Разнести 15 посылок по одному району. Маршрут и инструкции выдадут до старта.',date:day(1),apps:[],status:'approved',duration:'1 день',format:'На месте'},
  {id:'j6',by:'e2',company:'DHL',title:'Сортировка посылок на 3 дня',cat:'Курьер',pay:'2500 сом/день',desc:'Помощь с маркировкой и сортировкой отправлений в смену до 5 часов.',date:day(3),apps:[],status:'approved',duration:'3 дня',format:'На месте'},
  {id:'j7',by:'e1',company:'Starbucks',title:'Помощник официанта на фестиваль',cat:'Официант',pay:'2800 сом/день',desc:'Сервис гостей и уборка зоны за 2 смены. Опыт не обязателен.',date:day(2),apps:[],status:'approved',duration:'2 дня',format:'На месте'},
  {id:'j8',by:'e1',company:'Мубарак',title:'Официант на одну неделю',cat:'Официант',pay:'12000 сом/неделю',desc:'Помощь в зале, сервировка и выдача заказов. Смена 4 часа.',date:day(5),apps:[],status:'approved',duration:'1 неделя',format:'На месте'},
  {id:'j9',by:'e2',company:'Coursera',title:'Помощник онлайн-репетитора',cat:'Репетитор',pay:'12000 сом/неделю',desc:'Проверка домашних задач и короткие консультации по школьной программе.',date:day(1),apps:[],status:'approved',duration:'1 неделя',format:'Удалённо'},
  {id:'j10',by:'e2',company:'Duolingo',title:'Разбор английского за 3 дня',cat:'Репетитор',pay:'2500 сом/день',desc:'Три коротких занятия для группы студентов уровня A2. Материалы предоставим.',date:day(4),apps:[],status:'approved',duration:'3 дня',format:'Удалённо'},
  {id:'j11',by:'e2',company:'Canva',title:'Создание 5 карточек для соцсетей',cat:'Дизайн',pay:'12000 сом/неделю',desc:'Подготовить пять адаптивных карточек в Canva по готовому тексту и бренд-гайду.',date:day(2),apps:[],status:'approved',duration:'1 неделя',format:'Удалённо'},
  {id:'j12',by:'e2',company:'Nike',title:'Адаптация баннеров на 3 дня',cat:'Дизайн',pay:'9000 сом/проект',desc:'Подготовить 6 размеров баннера для рекламной кампании. Figma обязателен.',date:day(5),apps:[],status:'approved',duration:'3 дня',format:'Удалённо'},
  {id:'j13',by:'e2',company:'Google',title:'Тестирование лендинга за 2 дня',cat:'IT',pay:'8000 сом/проект',desc:'Проверить мобильную и desktop-версию, собрать список ошибок в таблице.',date:day(1),apps:[],status:'approved',duration:'2 дня',format:'Удалённо'},
  {id:'j14',by:'e2',company:'Microsoft',title:'Помощник QA на 1 месяц',cat:'IT',pay:'30000 сом/мес',desc:'Ручное тестирование интерфейса, оформление баг-репортов и ретест исправлений.',date:day(3),apps:[],status:'approved',duration:'1 месяц',format:'Удалённо'},
  {id:'j15',by:'e2',company:'Airbnb',title:'Подготовка постов на 1 неделю',cat:'SMM',pay:'12000 сом/неделю',desc:'Написать 8 постов и подобрать визуал для аккаунта сервиса путешествий.',date:day(2),apps:[],status:'approved',duration:'1 неделя',format:'Удалённо'},
  {id:'j16',by:'e2',company:'HubSpot',title:'Подбор контента на 2 недели',cat:'SMM',pay:'18000 сом/проект',desc:'Собрать контент-план, идеи сторис и короткие тексты для бизнес-блога.',date:day(5),apps:[],status:'approved',duration:'2 недели',format:'Удалённо'},
  {id:'j17',by:'e1',company:'Samsung',title:'Промоутер на выставку на 1 день',cat:'Промоутер',pay:'3000 сом/день',desc:'Представить продукт, отвечать на базовые вопросы и фиксировать лиды.',date:day(1),apps:[],status:'approved',duration:'1 день',format:'На месте'},
  {id:'j18',by:'e1',company:'H&M',title:'Помощник на распродажу на 3 дня',cat:'Промоутер',pay:'9000 сом/проект',desc:'Помощь с примерочной зоной, консультации и поддержание порядка.',date:day(4),apps:[],status:'approved',duration:'3 дня',format:'На месте'},
  {id:'j19',by:'e2',company:'Meta',title:'Проверка перевода за 3 дня',cat:'Перевод',pay:'9000 сом/проект',desc:'Проверить 15 коротких интерфейсных строк на естественность и терминологию.',date:day(2),apps:[],status:'approved',duration:'3 дня',format:'Удалённо'},
  {id:'j20',by:'e2',company:'Coursera',title:'Субтитры на 1 неделю',cat:'Перевод',pay:'12000 сом/неделю',desc:'Добавить русские субтитры к 10 коротким учебным видео по тайм-коду.',date:day(6),apps:[],status:'approved',duration:'1 неделя',format:'Удалённо'},
  {id:'j21',by:'e1',company:'DHL',title:'Помощник на складе на 2 дня',cat:'Склад',pay:'6000 сом/проект',desc:'Разложить и проверить 100 отправлений. Смена до 6 часов.',date:day(3),apps:[],status:'approved',duration:'2 дня',format:'На месте'},
  {id:'j22',by:'e1',company:'FedEx',title:'Сортировка посылок на 1 неделю',cat:'Склад',pay:'16000 сом/неделю',desc:'Сортировка по зонам, маркировка и контроль количества в смену.',date:day(5),apps:[],status:'approved',duration:'1 неделя',format:'На месте'},
  {id:'j23',by:'e2',company:'Uber',title:'Сбор данных маршрутов на 1 неделю',cat:'Другое',pay:'12000 сом/неделю',desc:'Собрать примерные данные маршрутов и времени поездок в таблицу.',date:day(2),apps:[],status:'approved',duration:'1 неделя',format:'Удалённо'},
  {id:'j24',by:'e2',company:'Airbnb',title:'Проверка описаний объектов на 2 недели',cat:'Другое',pay:'18000 сом/проект',desc:'Проверить 50 описаний на ясность, ошибки и соответствие стандарту.',date:day(6),apps:[],status:'approved',duration:'2 недели',format:'Удалённо'}
];
const seedAccounts=[
  {id:'seed_admin',role:'admin',name:'админ',email:'asianshark@gmail.com',hash:'15e2b0d3c33891ebb0f1ef609ec419420c20e320ce94c65fbc8c3312448eb225',idOk:true,ratings:[]},
  {id:'seed_employer',role:'employer',name:'канат',email:'kanat@gmail.com',hash:'0a1d18a485f77dcee53ea81f1010276b67153b745219afc4eac4288045f5ca3d',company:'канат',idOk:true,ratings:[]},
  {id:'seed_student',role:'worker',name:'тимур',email:'timur@gmail.com',hash:'4b249a431acbe448101d76bfb7ba0b066ab93daad3dfbb03c93d90e817300ce3',cat:'IT',bio:'',portfolio:[],idOk:true,ratings:[]}
];
let U=ls.get('sj_users',null)||seedU;
let J=ls.get('sj_jobs',null)||seedJ;
let me=ls.get('sj_me',null);
let chatData=ls.get('sj_chats',{})||{};
for(const job of J){
  job.apps=Array.isArray(job.apps)?job.apps:[];
  job.appStatus=job.appStatus&&typeof job.appStatus==='object'?job.appStatus:{};
  job.apps.forEach(id=>{if(!job.appStatus[id])job.appStatus[id]='pending'});
}
for(const seed of seedPortfolioUsers){
  const existing=U.find(u=>u.id===seed.id);
  if(existing){
    const {id,portfolio,ratings,...fields}=seed;
    Object.assign(existing,fields);
    if(!Array.isArray(existing.portfolio))existing.portfolio=portfolio;
    if(!Array.isArray(existing.ratings))existing.ratings=ratings;
  }else{
    U.push(seed);
  }
}
for(const seed of seedJ){
  const existing=J.find(j=>j.id===seed.id);
  if(existing){
    if(!existing.status)existing.status='approved';
    if(!existing.duration)existing.duration=seed.duration;
    if(!existing.format)existing.format=seed.format;
  }else{
    J.push(seed);
  }
}
for(const account of seedAccounts){
  const existing=U.find(u=>u.email===account.email);
  if(existing){
    const {id,portfolio,bio,ratings,...fields}=account;
    Object.assign(existing,fields);
    if(!Array.isArray(existing.portfolio))existing.portfolio=[];
    if(!Array.isArray(existing.ratings))existing.ratings=[];
  }else{
    U.push(account);
  }
}
const save=()=>{ls.set('sj_users',U);ls.set('sj_jobs',J);ls.set('sj_me',me);ls.set('sj_chats',chatData)};
const user=id=>U.find(u=>u.id===id);
const cur=()=>user(me);
save();
const isPublicJob=j=>!j.status||j.status==='approved';
const jobStatusText=j=>{
  const statuses=currentLang==='en'?{pending:'Awaiting moderation',approved:'Published',rejected:'Rejected',completed:'Completed'}:{pending:'Ожидает модерации',approved:'Опубликована',rejected:'Отклонена',completed:'Завершена'};
  return statuses[j.status]||statuses.approved;
};
const avg=u=>u.ratings?.length?u.ratings.reduce((a,r)=>a+r.s,0)/u.ratings.length:0;
const stars=n=>{const r=Math.round(n);return '★'.repeat(r)+'☆'.repeat(5-r)};
const ratingText=u=>u.ratings?.length?`<span class="stars">${stars(avg(u))}</span> ${avg(u).toFixed(1)} (${u.ratings.length})`:`<span class="mut">${currentLang==='en'?'No ratings yet':'Пока без оценок'}</span>`;
const age=d=>{const b=new Date(d),t=new Date();let a=t.getFullYear()-b.getFullYear();if(t<new Date(t.getFullYear(),b.getMonth(),b.getDate()))a--;return a};
const fmtDate=d=>new Date(d).toLocaleDateString(currentLang==='en'?'en-US':'ru-RU',{day:'numeric',month:'long'});
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);

function toast(t){
  t=translateText(t);
  const el=$('#toast');el.textContent=t;el.classList.add('on');
  clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2400);
}
function animateButton(button,kind='action'){
  if(!button||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const frames={
    apply:[{transform:'scale(1)',filter:'brightness(1)'},{transform:'scale(.94)',filter:'brightness(1.35)'},{transform:'scale(1.03)',filter:'brightness(1)'},{transform:'scale(1)'}],
    search:[{transform:'translateX(0)'},{transform:'translateX(4px) scale(.98)'},{transform:'translateX(-2px)'},{transform:'translateX(0)'}],
    nav:[{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(1px)'},{transform:'translateY(0)'}],
    filter:[{transform:'scale(1) rotate(0)'},{transform:'scale(.9) rotate(-3deg)'},{transform:'scale(1.04) rotate(2deg)'},{transform:'scale(1) rotate(0)'}],
    create:[{transform:'scale(1) rotate(0)'},{transform:'scale(.96) rotate(2deg)'},{transform:'scale(1.04) rotate(-1deg)'},{transform:'scale(1) rotate(0)'}],
    auth:[{transform:'translateX(0)'},{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],
    close:[{transform:'rotate(0) scale(1)'},{transform:'rotate(90deg) scale(.9)'},{transform:'rotate(0) scale(1)'}],
    danger:[{transform:'translateX(0)'},{transform:'translateX(-2px)'},{transform:'translateX(2px)'},{transform:'translateX(0)'}],
    action:[{transform:'scale(1)'},{transform:'scale(.95)'},{transform:'scale(1.02)'},{transform:'scale(1)'}]
  };
  button.animate(frames[kind]||frames.action,{duration:kind==='apply'?360:250,easing:'cubic-bezier(.2,.8,.2,1)'});
}

const ICON={
  sun:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>'
};
function setTheme(t){
  const dark=t==='dark',button=$('#settingsTheme');
  document.documentElement.dataset.theme=t;ls.set('sj_theme',t);
  button.dataset.mode=t;
  button.setAttribute('aria-label',currentLang==='en'?(dark?'Switch to light theme':'Switch to dark theme'):(dark?'Включить светлую тему':'Включить тёмную тему'));
  button.setAttribute('aria-pressed',String(dark));
  const value=$('#settingsThemeValue');
  if(value)value.textContent=currentLang==='en'?(dark?'Dark':'Light'):(dark?'Тёмная':'Светлая');
}
setTheme(ls.get('sj_theme',null)||'dark');
$('#settingsTheme').onclick=()=>{animateButton($('#settingsTheme'),'action');setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')};
const settings=$('#settings'),settingsMenu=$('#settingsMenu');
function closeSettings(){settingsMenu.hidden=true;settings.setAttribute('aria-expanded','false')}
settings.onclick=()=>{const open=settingsMenu.hidden;settingsMenu.hidden=!open;settings.setAttribute('aria-expanded',String(open))};
document.querySelectorAll('[data-lang]').forEach(button=>button.onclick=()=>setLanguage(button.dataset.lang));
document.addEventListener('click',e=>{if(!e.target.closest('.settings'))closeSettings()});

const dlg=$('#dlg');
const openDlg=html=>{if(dlg.classList.contains('auth-dlg')){stopAuthAnim();window.stopAuthWatch&&window.stopAuthWatch();dlg.classList.remove('auth-dlg')}dlg.innerHTML='<button class="x" data-act="close" aria-label="Закрыть">✕</button>'+html;applyLanguage();if(!dlg.open)dlg.showModal();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)dlg.animate([{opacity:0,transform:'translateY(10px) scale(.98)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:220,easing:'ease-out'})};
const closeDlg=()=>dlg.open&&dlg.close();
/* ===== Split-Screen Auth: оболочка и анимация (логика форм не менялась) ===== */
const EYE='<svg class="eye-on" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><svg class="eye-off" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.5 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7c1.7 0 3.2-.4 4.5-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
const eyeBtn='<button type="button" class="eye" data-act="eye" aria-label="Показать пароль" aria-pressed="false">'+EYE+'</button>';
const authTabs=a=>`<div class="auth-tabs" role="tablist"><button type="button" role="tab" aria-selected="${a==='in'}" class="${a==='in'?'on':''}" data-act="in">Вход</button><button type="button" role="tab" aria-selected="${a==='up'}" class="${a==='up'?'on':''}" data-act="up">Регистрация</button></div>`;
let authRaf=0;
function authSand(cv){
  const ctx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),P=[];
  const mk=(r)=>({t:r?Math.random():0,u:Math.random()*2-1,v:.35+Math.random()*.65,s:.6+Math.random()*1.5});
  const fit=()=>{const b=cv.getBoundingClientRect();W=b.width;H=b.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);P=Array.from({length:W<500?90:170},()=>mk(1))};
  const wid=t=>Math.min(W*.2,H*.26)*Math.pow(Math.abs(Math.cos(Math.PI*t)),1.25);
  const frame=(ts)=>{
    if(!cv.isConnected||!dlg.open)return;
    ctx.clearRect(0,0,W,H);const light=document.documentElement.dataset.theme!=='dark';ctx.globalCompositeOperation=light?'source-over':'lighter';const RC=light?'42,140,192':'232,64,79';
    const cx=W*.5,top=H*.3,len=H*.46,pulse=.5+.5*Math.sin(ts/1400);
    const g=ctx.createRadialGradient(cx,H*.5,0,cx,H*.5,Math.max(W,H)*.55);g.addColorStop(0,`rgba(${RC},${.16+.06*pulse})`);g.addColorStop(1,`rgba(${RC},0)`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    for(let k=0;k<3;k++){const p=((ts/5200)+k/3)%1;ctx.strokeStyle=`rgba(${RC},${.16*(1-p)*(light?1.6:1)})`;ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,H*.5,60+p*Math.min(W,H)*.5,0,7);ctx.stroke()}
    for(const q of P){
      if(!still)q.t+=.0016*q.v*(1+2.4*Math.pow(Math.abs(Math.cos(Math.PI*q.t)),-.4)*.35);
      if(q.t>=1)Object.assign(q,mk(0));
      const x=cx+q.u*wid(q.t),y=top+q.t*len,a=Math.sin(Math.PI*q.t)*.9+.1;
      ctx.fillStyle=light?`rgba(${30+q.t*20|0},${120+q.t*30|0},${175+q.t*20|0},${a*.85})`:`rgba(255,${110+q.t*60|0},${120+q.t*30|0},${a*.85})`;ctx.beginPath();ctx.arc(x,y,q.s,0,7);ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';
    if(!still)authRaf=requestAnimationFrame(frame);
  };
  fit();addEventListener('resize',fit);cv._off=()=>removeEventListener('resize',fit);
  authRaf=requestAnimationFrame(frame);
}
function stopAuthAnim(){cancelAnimationFrame(authRaf);const cv=dlg.querySelector('.auth-sand');cv&&cv._off&&cv._off()}
function openAuth(html){
  const card=dlg.querySelector('.auth-card');
  if(dlg.open&&dlg.classList.contains('auth-dlg')&&card){ // плавная смена формы без перезагрузки бренд-панели
    card.innerHTML=html;applyLanguage();card.parentElement.scrollTop=0;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)card.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
    return;
  }
  dlg.classList.add('auth-dlg');
  dlg.innerHTML=`<button class="x" data-act="close" aria-label="Закрыть">✕</button><div class="auth-split"><aside class="auth-brand"><canvas class="auth-sand" aria-hidden="true"></canvas><canvas class="auth-watch" aria-hidden="true"></canvas><button type="button" class="auth-logo" data-act="close" aria-label="Kairos — на сайт"><img class="logo-dark" src="logo.png" alt="" width="52" height="51"><img class="logo-light" src="logo-light.png" alt="" width="52" height="51"><img src="kairos-text.png" alt="Kairos" width="120" height="18"></button><div class="auth-slogan"><p class="eyebrow">KAIROS · АВТОМАТИЗАЦИЯ БИЗНЕСА</p><h2>Верните время.<br><span>Автоматизируйте остальное.</span></h2><p>Процессы, которые работают сами — пока вы занимаетесь главным.</p></div></aside><main class="auth-pane"><div class="auth-card">${html}</div></main></div>`;
  applyLanguage();
  if(!dlg.open)dlg.showModal();
  if(matchMedia('(min-width:861px)').matches){authSand(dlg.querySelector('.auth-sand'));window.authWatch&&window.authWatch(dlg.querySelector('.auth-watch'))}
}
dlg.addEventListener('close',()=>{if(dlg.open)return;stopAuthAnim();window.stopAuthWatch&&window.stopAuthWatch();dlg.classList.remove('auth-dlg')});

const F={jobCat:'',jobQ:'',talCat:'',talQ:''};
let categoryActiveIndex=0;
setLanguage(ls.get('sj_lang','ru'));
const burger=$('#burger'),navEl=$('#nav');
function closeNav(){navEl.classList.remove('open');burger.setAttribute('aria-expanded','false')}
burger.onclick=()=>{const open=!navEl.classList.contains('open');navEl.classList.toggle('open',open);burger.setAttribute('aria-expanded',String(open))};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeNav();closeSettings()}});
document.addEventListener('click',e=>{if(!e.target.closest('.bar'))closeNav()});
function go(v){
  if(v==='publish'&&cur()?.role!=='employer'){
    toast('Размещать вакансии могут работодатели');
    return;
  }
  closeNav();
  document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!==v);
  window.scrollTo({top:0,left:0,behavior:'smooth'});
  document.querySelectorAll('[data-go]').forEach(link=>{if(link.matches('nav [data-go]')){if(link.dataset.go===v)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')}});
  if(v==='home')renderHome();if(v==='jobs')renderJobs();if(v==='portfolio')renderTalents();if(v==='profile')renderProfile();
  const titles=currentLang==='en'?{home:'Home',about:'About',portfolio:'Portfolio',rules:'Rules',jobs:'Jobs',deadline:'Deadlines',faq:'FAQ',support:'Support',publish:'Post a job',profile:'Profile'}:{home:'Главная',about:'О нас',portfolio:'Портфолио',rules:'Правила',jobs:'Вакансии',deadline:'Дедлайны',faq:'Вопросы и ответы',support:'Техподдержка',publish:'Добавить вакансию',profile:'Личный кабинет'};
  document.title=`${titles[v]||'Kairos'} — Kairos`;
  const activeView=$('#'+v),heading=activeView?.querySelector('h1');
  if(heading&&document.activeElement!==document.body){heading.tabIndex=-1;heading.focus({preventScroll:true})}
  if(activeView&&!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(()=>activeView.querySelectorAll('h1,h2,h3,p,li,.chip').forEach((el,i)=>el.animate([{opacity:0,transform:'translateX(-10px)'},{opacity:1,transform:'translateX(0)'}],{duration:320,delay:Math.min(i*16,160),easing:'ease-out'})));
}
function renderAuth(){
  const u=cur();
  const profileButton=$('#profileButton');
  profileButton.hidden=!u;
  profileButton.setAttribute('aria-label',currentLang==='en'?'Profile':'Личный кабинет');
  profileButton.title=currentLang==='en'?'Profile':'Личный кабинет';
  $('#settingsAccount').innerHTML=u?`<button class="settings-account-button" role="menuitem" data-act="out">${currentLang==='en'?'Sign out':'Выйти'}</button>`:`<button class="settings-account-button" role="menuitem" data-act="in">${currentLang==='en'?'Sign in':'Войти'}</button><button class="settings-account-button is-primary" role="menuitem" data-act="up">${currentLang==='en'?'Sign up':'Регистрация'}</button>`;
  const publishNav=$('nav [data-go="publish"]');
  if(publishNav)publishNav.hidden=u?.role!=='employer';
}

function jobCard(j){
  const u=cur(),applied=u&&j.apps.includes(u.id);
  const action=u?.id===j.by?`<span class="mut">${currentLang==='en'?'Applications':'Откликов'}: ${j.apps.length}</span>`:u?.role==='worker'?`<button class="btn sm ${applied?'ghost':'solid'}" data-act="apply" data-id="${j.id}" ${applied?'disabled':''}>${applied?(currentLang==='en'?'Applied':'Вы откликнулись'):(currentLang==='en'?'Apply':'Откликнуться')}</button>`:`<span class="mut">${currentLang==='en'?'For students':'Доступно студентам'}</span>`;
  const duration=j.duration?`<span class="tag">${esc(j.duration)}</span>`:'';
  const format=j.format?`<span class="tag">${esc(j.format)}</span>`:'';
  return `<article class="job"><div class="job-info"><h3>${esc(j.title)}</h3><p class="mut">${esc(j.company)} · ${fmtDate(j.date)}</p><p>${esc(j.desc)}</p><div class="job-tags"><span class="tag">${esc(catLabel(j.cat))}</span>${duration}${format}</div></div><div class="job-action"><div class="pay">${esc(j.pay)}</div>${action}</div></article>`;
}
const chips=(sel,key)=>['',...CATS].map(c=>`<button class="chip ${F[key]===c?'on':''}" data-chip="${key}" data-v="${esc(c)}" aria-pressed="${F[key]===c}">${c?catLabel(c):(currentLang==='en'?'All':'Все')}</button>`).join('');
const empty=t=>`<p class="mut" style="padding:24px 0">${t}</p>`;
function renderHome(){
  renderCategoryDropdown();
  const icons=['🚚','🍽','🎓','🎨','💻','📣','📢','🌐','📦','✦'];
  $('#homeCats').innerHTML=CATS.map((c,i)=>`<button class="category-card" data-gocat="${c}" style="--category-index:${i}"><span class="category-card-icon" aria-hidden="true">${icons[i]}</span><span class="category-card-copy"><b>${esc(catLabel(c))}</b><small>${categoryCountLabel(c)}</small></span><span class="category-card-arrow" aria-hidden="true">↗</span></button>`).join('');
  const words=CATS.map((c,i)=>`<span><i class="marquee-icon" aria-hidden="true">${icons[i]}</i>${esc(catLabel(c))}</span>`).join('');
  $('#marq').innerHTML=words+words;
  const pub=J.filter(isPublicJob).length,stu=U.filter(u=>u.role==='worker').length,emp=new Set(J.filter(isPublicJob).map(j=>j.company)).size;
  $('#stats').innerHTML=[[pub,currentLang==='en'?'jobs':'вакансий'],[stu,currentLang==='en'?'students':'студентов'],[emp,currentLang==='en'?'companies':'компаний'],[MIN_AGE,currentLang==='en'?'minimum age':'лет минимум']].map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('');
  $('#homeJobs').innerHTML=[...J].filter(isPublicJob).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3).map(jobCard).join('')||empty(currentLang==='en'?'No jobs yet.':'Вакансий пока нет.');
}

function categoryLabel(value){return value?catLabel(value):(currentLang==='en'?'All categories':'Все категории')}
function categoryCount(value){return value?J.filter(j=>j.cat===value&&isPublicJob(j)).length:J.filter(isPublicJob).length}
function categoryCountLabel(value){
  const count=categoryCount(value);
  if(currentLang==='en')return `${count} ${count===1?'job':'jobs'}`;
  return `${count} ${count===1?'вакансия':count>=2&&count<=4?'вакансии':'вакансий'}`;
}
function categoryOptions(){
  return ['',...CATS].map((value,index)=>({
    value,
    label:categoryLabel(value),
    en:value?CAT_EN[CATS.indexOf(value)]||value:'All categories',
    count:categoryCount(value),
    selected:value===F.jobCat,
    index
  }));
}
function renderCategoryDropdown(){
  const root=$('#homeCategorySelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  const menu=root.querySelector('.category-menu');
  const hidden=root.querySelector('input[name="cat"]');
  const options=categoryOptions();
  const selected=options.find(option=>option.selected)||options[0];
  categoryActiveIndex=selected.index;
  hidden.value=selected.value;
  trigger.querySelector('.category-trigger-text').textContent=currentLang==='en'?selected.en:selected.label;
  trigger.setAttribute('aria-activedescendant',`homeCategoryOption-${selected.index}`);
  menu.innerHTML=options.map(option=>`
    <div class="category-option ${option.selected?'is-selected':''}" id="homeCategoryOption-${option.index}" role="option" aria-selected="${option.selected}" data-category="${esc(option.value)}">
      <span class="category-option-label">${esc(currentLang==='en'?option.en:option.label)}</span>
      <span class="category-option-count">${option.count}</span>
      <svg class="category-check" width="17" height="17" viewBox="0 0 17 17" aria-hidden="true"><path d="m3.5 8.7 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>`).join('');
  menu.querySelectorAll('[role="option"]').forEach(option=>{
    option.onclick=()=>selectCategory(option.dataset.category);
  });
}
function setCategoryMenu(open){
  const root=$('#homeCategorySelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  const menu=root.querySelector('.category-menu');
  root.classList.toggle('is-open',open);
  trigger.setAttribute('aria-expanded',String(open));
  if(open){
    menu.hidden=false;
    const menuHeight=Math.min(440,window.innerHeight-150);
    const openUp=trigger.getBoundingClientRect().bottom+8+menuHeight>window.innerHeight-12;
    root.classList.toggle('opens-up',openUp);
    setCategoryActive(categoryActiveIndex);
    requestAnimationFrame(()=>menu.classList.add('is-visible'));
  }else{
    menu.classList.remove('is-visible');
    menu.hidden=true;
  }
}
function setCategoryActive(index){
  const options=categoryOptions();
  categoryActiveIndex=(index+options.length)%options.length;
  const trigger=$('#homeCategorySelect .category-trigger');
  trigger.setAttribute('aria-activedescendant',`homeCategoryOption-${categoryActiveIndex}`);
  document.querySelectorAll('#homeCategoryMenu .category-option').forEach((option,i)=>{
    option.classList.toggle('is-active',i===categoryActiveIndex);
  });
  $(`#homeCategoryOption-${categoryActiveIndex}`)?.scrollIntoView({block:'nearest'});
}
function selectCategory(value){
  F.jobCat=value;
  renderCategoryDropdown();
  setCategoryMenu(false);
  $('#homeCategorySelect .category-trigger').focus();
}
function moveCategoryActive(delta){
  setCategoryActive(categoryActiveIndex+delta);
}

const SORT_OPTIONS=[
  {value:'new',label:'Сначала новые',en:'Newest first'},
  {value:'pay',label:'По оплате',en:'By pay'}
];
const TALENT_SORT_OPTIONS=[
  {value:'rate',label:'По рейтингу',en:'By rating'},
  {value:'port',label:'По числу работ',en:'By number of works'}
];
let sortActiveIndex=0;
function renderSortDropdown(){
  const root=$('#jobSortSelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  const menu=root.querySelector('.category-menu');
  const hidden=$('#jobSort');
  const selected=SORT_OPTIONS.find(option=>option.value===hidden.value)||SORT_OPTIONS[0];
  sortActiveIndex=SORT_OPTIONS.indexOf(selected);
  trigger.querySelector('.category-trigger-text').textContent=currentLang==='en'?selected.en:selected.label;
  trigger.setAttribute('aria-activedescendant',`jobSortOption-${selected.value}`);
  menu.innerHTML=SORT_OPTIONS.map(option=>`
    <div class="category-option sort-option ${option.value===selected.value?'is-selected':''}" id="jobSortOption-${option.value}" role="option" aria-selected="${option.value===selected.value}" data-sort="${option.value}">
      <span class="category-option-label">${esc(currentLang==='en'?option.en:option.label)}</span>
      <svg class="category-check" width="17" height="17" viewBox="0 0 17 17" aria-hidden="true"><path d="m3.5 8.7 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>`).join('');
  menu.querySelectorAll('[role="option"]').forEach(option=>{
    option.onclick=()=>selectSort(option.dataset.sort);
  });
}
function setSortMenu(open){
  const root=$('#jobSortSelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  const menu=root.querySelector('.category-menu');
  root.classList.toggle('is-open',open);
  trigger.setAttribute('aria-expanded',String(open));
  if(open){
    menu.hidden=false;
    const openUp=trigger.getBoundingClientRect().bottom+8+Math.min(220,window.innerHeight-150)>window.innerHeight-12;
    root.classList.toggle('opens-up',openUp);
    setSortActive(sortActiveIndex);
    requestAnimationFrame(()=>menu.classList.add('is-visible'));
  }else{
    menu.classList.remove('is-visible');
    menu.hidden=true;
  }
}
function setSortActive(index){
  sortActiveIndex=(index+SORT_OPTIONS.length)%SORT_OPTIONS.length;
  const trigger=$('#jobSortSelect .category-trigger');
  trigger.setAttribute('aria-activedescendant',`jobSortOption-${SORT_OPTIONS[sortActiveIndex].value}`);
  document.querySelectorAll('#jobSortMenu .category-option').forEach((option,i)=>option.classList.toggle('is-active',i===sortActiveIndex));
}
function selectSort(value){
  const hidden=$('#jobSort');
  hidden.value=value;
  renderSortDropdown();
  setSortMenu(false);
  $('#jobSortSelect .category-trigger').focus();
  renderJobs();
}

let talentSortActiveIndex=0;
function renderTalentSortDropdown(){
  const root=$('#talSortSelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  const menu=root.querySelector('.category-menu');
  const hidden=$('#talSort');
  const selected=TALENT_SORT_OPTIONS.find(option=>option.value===hidden.value)||TALENT_SORT_OPTIONS[0];
  talentSortActiveIndex=TALENT_SORT_OPTIONS.indexOf(selected);
  trigger.querySelector('.category-trigger-text').textContent=currentLang==='en'?selected.en:selected.label;
  trigger.setAttribute('aria-activedescendant',`talSortOption-${selected.value}`);
  menu.innerHTML=TALENT_SORT_OPTIONS.map(option=>`
    <div class="category-option sort-option ${option.value===selected.value?'is-selected':''}" id="talSortOption-${option.value}" role="option" aria-selected="${option.value===selected.value}" data-tal-sort="${option.value}">
      <span class="category-option-label">${esc(currentLang==='en'?option.en:option.label)}</span>
      <svg class="category-check" width="17" height="17" viewBox="0 0 17 17" aria-hidden="true"><path d="m3.5 8.7 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>`).join('');
  menu.querySelectorAll('[role="option"]').forEach(option=>{
    option.onclick=()=>selectTalentSort(option.dataset.talSort);
  });
}
function setTalentSortMenu(open){
  const root=$('#talSortSelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  const menu=root.querySelector('.category-menu');
  root.classList.toggle('is-open',open);
  trigger.setAttribute('aria-expanded',String(open));
  if(open){
    menu.hidden=false;
    const openUp=trigger.getBoundingClientRect().bottom+8+Math.min(220,window.innerHeight-150)>window.innerHeight-12;
    root.classList.toggle('opens-up',openUp);
    setTalentSortActive(talentSortActiveIndex);
    requestAnimationFrame(()=>menu.classList.add('is-visible'));
  }else{
    menu.classList.remove('is-visible');
    menu.hidden=true;
  }
}
function setTalentSortActive(index){
  talentSortActiveIndex=(index+TALENT_SORT_OPTIONS.length)%TALENT_SORT_OPTIONS.length;
  const trigger=$('#talSortSelect .category-trigger');
  trigger.setAttribute('aria-activedescendant',`talSortOption-${TALENT_SORT_OPTIONS[talentSortActiveIndex].value}`);
  document.querySelectorAll('#talSortMenu .category-option').forEach((option,i)=>option.classList.toggle('is-active',i===talentSortActiveIndex));
}
function selectTalentSort(value){
  $('#talSort').value=value;
  renderTalentSortDropdown();
  setTalentSortMenu(false);
  $('#talSortSelect .category-trigger').focus();
  renderTalents();
}

document.addEventListener('click',e=>{
  const root=$('#homeCategorySelect');
  if(!root)return;
  if(!root.contains(e.target))return;
  const trigger=e.target.closest('.category-trigger');
  const option=e.target.closest('.category-option');
  if(trigger){
    const open=trigger.getAttribute('aria-expanded')==='true';
    if(!open)categoryActiveIndex=categoryOptions().findIndex(option=>option.selected);
    setCategoryMenu(!open);
  }else if(!option&&!root.contains(e.target)){
    setCategoryMenu(false);
  }
});
document.addEventListener('click',e=>{
  const root=$('#jobSortSelect');
  if(!root)return;
  if(!root.contains(e.target))return;
  const trigger=e.target.closest('.category-trigger');
  const option=e.target.closest('.sort-option');
  if(trigger){
    const open=trigger.getAttribute('aria-expanded')==='true';
    if(!open)sortActiveIndex=SORT_OPTIONS.findIndex(option=>option.value===$('#jobSort').value);
    setSortMenu(!open);
  }else if(!option&&!root.contains(e.target)){
    setSortMenu(false);
  }
});
document.addEventListener('click',e=>{
  const root=$('#talSortSelect');
  if(!root)return;
  if(!root.contains(e.target))return;
  const trigger=e.target.closest('.category-trigger');
  const option=e.target.closest('[data-tal-sort]');
  if(trigger){
    const open=trigger.getAttribute('aria-expanded')==='true';
    if(!open)talentSortActiveIndex=TALENT_SORT_OPTIONS.findIndex(option=>option.value===$('#talSort').value);
    setTalentSortMenu(!open);
  }else if(!option&&!root.contains(e.target)){
    setTalentSortMenu(false);
  }
});
document.addEventListener('click',e=>{
  const root=$('#signupCategorySelect');
  if(!root)return;
  if(!root.contains(e.target))return;
  const trigger=e.target.closest('.category-trigger');
  const option=e.target.closest('[data-signup-category]');
  if(trigger||option)e.stopImmediatePropagation();
  if(trigger){
    const open=trigger.getAttribute('aria-expanded')==='true';
    if(!open)signupActiveIndex=CATS.indexOf(root.querySelector('input[name="cat"]').value);
    setSignupMenu(!open);
  }else if(!option&&!root.contains(e.target)){
    setSignupMenu(false);
  }
});
document.addEventListener('keydown',e=>{
  const root=$('#homeCategorySelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  if(!root.contains(e.target)&&e.key==='Escape')setCategoryMenu(false);
  if(e.target!==trigger)return;
  if(['ArrowDown','ArrowUp','Home','End','Enter',' ','Escape'].includes(e.key)){
    e.preventDefault();
    const open=trigger.getAttribute('aria-expanded')==='true';
    if(e.key==='Escape'){setCategoryMenu(false);return}
    if(!open){
      categoryActiveIndex=categoryOptions().findIndex(option=>option.selected);
      setCategoryMenu(true);
      if(e.key==='ArrowDown')moveCategoryActive(1);
      if(e.key==='ArrowUp')moveCategoryActive(-1);
      if(e.key==='Home')setCategoryActive(0);
      if(e.key==='End')setCategoryActive(categoryOptions().length-1);
      return;
    }
    if(e.key==='ArrowDown')moveCategoryActive(1);
    if(e.key==='ArrowUp')moveCategoryActive(-1);
    if(e.key==='Home')setCategoryActive(0);
    if(e.key==='End')setCategoryActive(categoryOptions().length-1);
    if(e.key==='Enter'||e.key===' ')selectCategory(categoryOptions()[categoryActiveIndex].value);
  }
});
document.addEventListener('keydown',e=>{
  const root=$('#jobSortSelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  if(!root.contains(e.target)&&e.key==='Escape')setSortMenu(false);
  if(e.target!==trigger||!['ArrowDown','ArrowUp','Home','End','Enter',' ','Escape'].includes(e.key))return;
  e.preventDefault();
  const open=trigger.getAttribute('aria-expanded')==='true';
  if(e.key==='Escape'){setSortMenu(false);return}
  if(!open){
    sortActiveIndex=SORT_OPTIONS.findIndex(option=>option.value===$('#jobSort').value);
    setSortMenu(true);
    if(e.key==='ArrowDown')setSortActive(sortActiveIndex+1);
    if(e.key==='ArrowUp')setSortActive(sortActiveIndex-1);
    if(e.key==='Home')setSortActive(0);
    if(e.key==='End')setSortActive(SORT_OPTIONS.length-1);
    return;
  }
  if(e.key==='ArrowDown')setSortActive(sortActiveIndex+1);
  if(e.key==='ArrowUp')setSortActive(sortActiveIndex-1);
  if(e.key==='Home')setSortActive(0);
  if(e.key==='End')setSortActive(SORT_OPTIONS.length-1);
  if(e.key==='Enter'||e.key===' ')selectSort(SORT_OPTIONS[sortActiveIndex].value);
});
document.addEventListener('keydown',e=>{
  const root=$('#talSortSelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  if(!root.contains(e.target)&&e.key==='Escape')setTalentSortMenu(false);
  if(e.target!==trigger||!['ArrowDown','ArrowUp','Home','End','Enter',' ','Escape'].includes(e.key))return;
  e.preventDefault();
  const open=trigger.getAttribute('aria-expanded')==='true';
  if(e.key==='Escape'){setTalentSortMenu(false);return}
  if(!open){
    talentSortActiveIndex=TALENT_SORT_OPTIONS.findIndex(option=>option.value===$('#talSort').value);
    setTalentSortMenu(true);
    if(e.key==='ArrowDown')setTalentSortActive(talentSortActiveIndex+1);
    if(e.key==='ArrowUp')setTalentSortActive(talentSortActiveIndex-1);
    if(e.key==='Home')setTalentSortActive(0);
    if(e.key==='End')setTalentSortActive(TALENT_SORT_OPTIONS.length-1);
    return;
  }
  if(e.key==='ArrowDown')setTalentSortActive(talentSortActiveIndex+1);
  if(e.key==='ArrowUp')setTalentSortActive(talentSortActiveIndex-1);
  if(e.key==='Home')setTalentSortActive(0);
  if(e.key==='End')setTalentSortActive(TALENT_SORT_OPTIONS.length-1);
  if(e.key==='Enter'||e.key===' ')selectTalentSort(TALENT_SORT_OPTIONS[talentSortActiveIndex].value);
});
document.addEventListener('click',e=>{
  const root=$('#talSortSelect');
  if(!root)return;
  if(root.contains(e.target))return;
  setTalentSortMenu(false);
});
document.addEventListener('keydown',e=>{
  const root=$('#signupCategorySelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  if(!root.contains(e.target)&&e.key==='Escape')setSignupMenu(false);
  if(e.target!==trigger||!['ArrowDown','ArrowUp','Home','End','Enter',' ','Escape'].includes(e.key))return;
  e.preventDefault();
  const open=trigger.getAttribute('aria-expanded')==='true';
  if(e.key==='Escape'){setSignupMenu(false);return}
  if(!open){
    signupActiveIndex=CATS.indexOf(root.querySelector('input[name="cat"]').value);
    setSignupMenu(true);
    if(e.key==='ArrowDown')setSignupActive(signupActiveIndex+1);
    if(e.key==='ArrowUp')setSignupActive(signupActiveIndex-1);
    if(e.key==='Home')setSignupActive(0);
    if(e.key==='End')setSignupActive(CATS.length-1);
    return;
  }
  if(e.key==='ArrowDown')setSignupActive(signupActiveIndex+1);
  if(e.key==='ArrowUp')setSignupActive(signupActiveIndex-1);
  if(e.key==='Home')setSignupActive(0);
  if(e.key==='End')setSignupActive(CATS.length-1);
  if(e.key==='Enter'||e.key===' ')selectSignupCategory(CATS[signupActiveIndex]);
});
function renderJobs(){
  renderSortDropdown();
  $('#jobCats').innerHTML=chips('#jobCats','jobCat');
  const q=($('#jobQ').value||F.jobQ).toLowerCase();
  let list=J.filter(j=>isPublicJob(j)&&(!F.jobCat||j.cat===F.jobCat)&&(j.title+j.desc+j.company).toLowerCase().includes(q));
  list.sort($('#jobSort').value==='pay'?(a,b)=>(parseInt(b.pay.replace(/\D/g,''))||0)-(parseInt(a.pay.replace(/\D/g,''))||0):(a,b)=>b.date.localeCompare(a.date));
  $('#jobList').innerHTML=list.map(jobCard).join('')||empty(currentLang==='en'?'Nothing found. Choose another category.':'Ничего не найдено. Выберите другую категорию.');
}

function renderTalents(){
  renderTalentSortDropdown();
  $('#talCats').innerHTML=chips('#talCats','talCat');
  const q=$('#talQ').value.toLowerCase();
  let list=U.filter(u=>u.role==='worker'&&(!F.talCat||u.cat===F.talCat)&&(u.name+nameLabel(u.name)+(u.bio||'')+u.cat).toLowerCase().includes(q));
  list.sort($('#talSort').value==='port'?(a,b)=>b.portfolio.length-a.portfolio.length:(a,b)=>avg(b)-avg(a));
  $('#talList').innerHTML=list.map(u=>`<div class="card" tabindex="0" data-talent="${u.id}"><div class="ava">${esc(nameLabel(u.name)[0])}</div><h3>${esc(nameLabel(u.name))}</h3><p class="mut">${esc(catLabel(u.cat))} · ${currentLang==='en'?'works':'работ'}: ${u.portfolio.length}</p>${ratingText(u)}</div>`).join('')||empty(currentLang==='en'?'No one found.':'Никого не нашли.');
}
function showTalent(id){
  const u=user(id),me_=cur(),own=me_?.id===id;
  const portfolio=u.portfolio?.map(w=>`<div class="work portfolio-work">${w.container?`<span class="portfolio-container">${esc(w.container)}</span>`:''}<b>${esc(w.t)}</b><p>${esc(w.d)}</p>${w.skills?.length?`<div class="skill-palette">${w.skills.map(skill=>`<span class="skill-chip" style="--skill-color:${esc(skill.color)}">${esc(skill.name)}</span>`).join('')}</div>`:''}${w.l?`<a href="${esc(w.l)}" target="_blank" rel="noopener noreferrer">Открыть работу</a>`:''}</div>`).join('')||'<p class="mut">Пока пусто.</p>';
  const applicant=me_?.role==='employer'&&J.some(j=>j.by===me_.id&&j.apps.includes(id));
  const review=own?'':applicant?`<form data-form="rate" data-id="${id}"><h3>Оставить оценку</h3><select name="s">${[5,4,3,2,1].map(n=>`<option value="${n}">${stars(n)} ${n}</option>`).join('')}</select><textarea name="t" rows="2" placeholder="Короткий отзыв" required maxlength="300"></textarea><button class="btn solid">Оценить</button></form>`:me_?.role==='employer'?'<p class="mut">Оставить отзыв можно только студенту, который откликнулся на вашу вакансию.</p>':me_?'<p class="mut">Отзывы оставляют только работодатели.</p>':'<p><button class="btn solid" data-act="in">Войти</button> <span class="mut">как работодатель, чтобы оценить</span></p>';
  openDlg(`<h3>${esc(nameLabel(u.name))}</h3><p class="mut">${esc(u.cat?catLabel(u.cat):u.company||'')}</p><p>${esc(u.bio||'')}</p><p>${ratingText(u)}</p><h3 style="margin-top:16px">Портфолио</h3>${portfolio}<h3 style="margin-top:16px">Отзывы</h3>${u.ratings.map(r=>`<p><span class="stars">${stars(r.s)}</span> <b>${esc(r.by)}</b><br>${esc(r.t)}</p>`).join('')||'<p class="mut">Отзывов нет.</p>'}${review}`);
}

const chatThreadKey=(a,b)=>[a,b].sort().join('__');
const chatTime=d=>new Date(d).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
function openChat(targetId){
  const u=cur();
  if(!u||!['worker','employer'].includes(u.role))return toast('Чаты доступны студентам и работодателям');
  const recipients=U.filter(x=>x.id!==u.id&&x.role=== (u.role==='worker'?'employer':'worker'));
  const target=recipients.find(x=>x.id===targetId)||recipients[0];
  if(!target)return openDlg(`<h3>Чаты</h3><p class="mut">Пока нет доступных собеседников.</p>`);
  const key=chatThreadKey(u.id,target.id);
  const messages=chatData[key]||[];
  openDlg(`<h3>Чаты</h3><p class="mut">${u.role==='worker'?'Разговоры только с работодателями':'Разговоры только со студентами'}</p>
    <div class="chat-layout">
      <div class="chat-users">${recipients.map(x=>`<button class="chat-user ${x.id===target.id?'is-active':''}" data-chat-user="${x.id}"><b>${esc(x.name)}</b><span>${esc(x.role==='employer'?x.company||'Работодатель':'Студент')}</span></button>`).join('')}</div>
      <div class="chat-thread">
        <div class="chat-head"><b>${esc(target.name)}</b><span class="mut">${esc(target.role==='employer'?target.company||'Работодатель':'Студент')}</span></div>
        <div class="chat-messages">${messages.map(m=>`<div class="chat-message ${m.from===u.id?'is-mine':''}"><p>${esc(m.text)}</p><time>${chatTime(m.at)}</time></div>`).join('')||'<p class="mut chat-empty">Начните разговор первым сообщением.</p>'}</div>
        <form data-form="chat" data-target="${target.id}" class="chat-form"><input name="text" required maxlength="500" placeholder="Напишите сообщение"><button class="btn solid">Отправить</button></form>
      </div>
    </div>`);
  const thread=$('.chat-messages');
  if(thread)thread.scrollTop=thread.scrollHeight;
}
function openWorkConditions(){
  const u=cur();
  const worker=u?.role==='worker';
  const employer=u?.role==='employer';
  if(!worker&&!employer)return toast('Войдите как студент или работодатель');
  openDlg(`<h3>Условия работы</h3><p class="mut">${worker?'Правила для студентов':'Правила для работодателей'}</p>
    <div class="doc-grid">${worker?`
      <section class="doc-card"><h3>График и задачи</h3><p>Согласуйте время, формат и объём до начала работы. Не принимайте устные изменения без подтверждения.</p></section>
      <section class="doc-card"><h3>Оплата</h3><p>Зафиксируйте сумму и способ оплаты до выполнения задачи. Не переводите деньги за получение работы.</p></section>
      <section class="doc-card"><h3>Безопасность</h3><p>Не передавайте пароли, коды подтверждения и личные документы вне необходимых случаев.</p></section>`:`
      <section class="doc-card"><h3>Описание вакансии</h3><p>Указывайте понятные задачи, срок, график, формат работы и размер оплаты.</p></section>
      <section class="doc-card"><h3>Общение со студентами</h3><p>Отвечайте по существу, уважайте время и не требуйте неоплачиваемых тестовых задач.</p></section>
      <section class="doc-card"><h3>Конфиденциальность</h3><p>Не запрашивайте пароли, коды и данные, которые не нужны для выполнения согласованной задачи.</p></section>`}
    </div>`);
}
function openConfidentialDocs(){
  const u=cur();
  const worker=u?.role==='worker';
  const employer=u?.role==='employer';
  if(!worker&&!employer)return toast('Войдите как студент или работодатель');
  openDlg(`<h3>Конфиденциальные документы</h3><p class="mut">${worker?'Что можно и нельзя студенту':'Что можно и нельзя работодателю'}</p>
    <div class="doc-grid">${worker?`
      <section class="doc-card allowed"><h3>Можно</h3><ul><li>Передавать согласованные файлы и результаты.</li><li>Уточнять объём и дедлайн в чате.</li><li>Использовать достоверные данные профиля.</li></ul></section>
      <section class="doc-card forbidden"><h3>Нельзя</h3><ul><li>Передавать пароли и коды подтверждения.</li><li>Фальсифицировать документы или портфолио.</li><li>Принимать оплату за работу вне согласованных условий.</li></ul></section>`:`
      <section class="doc-card allowed"><h3>Можно</h3><ul><li>Публиковать вакансии с ясными условиями.</li><li>Просматривать отклики и оставлять отзывы.</li><li>Запрашивать данные, необходимые для задачи.</li></ul></section>
      <section class="doc-card forbidden"><h3>Нельзя</h3><ul><li>Запрашивать пароли и коды подтверждения.</li><li>Требовать личные документы без обоснования.</li><li>Предлагать незаконные или опасные задачи.</li></ul></section>`}
    </div>`);
}
function profileTools(u){
  if(!['worker','employer'].includes(u.role))return '';
  return `<div class="profile-tools"><button class="profile-tool" data-act="chat"><span aria-hidden="true">✉</span><b>Чаты</b><small>${u.role==='worker'?'Только с работодателями':'Только со студентами'}</small></button><button class="profile-tool" data-act="conditions"><span aria-hidden="true">◷</span><b>Условия работы</b><small>Правила для вашей роли</small></button><button class="profile-tool" data-act="docs"><span aria-hidden="true">▤</span><b>Документы</b><small>Что можно и нельзя</small></button></div>`;
}

function employerApplications(u){
  const entries=J.filter(j=>j.by===u.id).flatMap(j=>j.apps.map(studentId=>({
    job:j,
    student:user(studentId),
    status:j.appStatus?.[studentId]||'pending'
  }))).filter(entry=>entry.student);
  if(!entries.length)return `<section class="application-inbox"><div class="row"><h2>Почта откликов</h2><span class="tag">${currentLang==='en'?'0 new':'0 новых'}</span></div>${empty('Новых откликов пока нет.')}</section>`;
  const items=entries.map(({job,student,status})=>`
    <article class="application-item">
      <div class="row">
        <div><b>${esc(student.name)}</b><p class="mut">${esc(catLabel(student.cat))} · ${esc(job.title)}</p></div>
        <span class="status-pill status-${status==='accepted'?'approved':status==='rejected'?'rejected':'pending'}">${status==='accepted'?'Принят':status==='rejected'?'Отклонён':'Ожидает решения'}</span>
      </div>
      <p class="mut">${esc(student.bio||'Студент ещё не добавил описание.')}</p>
      <div class="moderation-actions">
        <button class="btn sm" data-act="viewapp" data-student="${student.id}">Открыть профиль</button>
        ${status==='pending'?`<button class="btn sm solid" data-act="acceptapp" data-job="${job.id}" data-student="${student.id}">Принять</button><button class="btn sm" data-act="rejectapp" data-job="${job.id}" data-student="${student.id}">Отклонить</button>`:''}
        ${status==='accepted'?`<button class="btn sm solid" data-act="chatapp" data-student="${student.id}">Открыть чат</button>`:''}
      </div>
    </article>`).join('');
  const pending=entries.filter(entry=>entry.status==='pending').length;
  return `<section class="application-inbox"><div class="row"><h2>Почта откликов</h2><span class="tag">${pending} ${currentLang==='en'?'new':'новых'}</span></div>${items}</section>`;
}

function renderProfile(){
  const u=cur(),box=$('#profile');
  if(!u){box.innerHTML='<h1>Личный кабинет</h1><p>Войдите, чтобы продолжить.</p><button class="btn solid" data-act="in">Войти</button>';applyLanguage();return}
  const roleName=currentLang==='en'?{worker:'Student',employer:'Employer',admin:'Administrator'}[u.role]:{worker:'Студент',employer:'Работодатель',admin:'Администратор'}[u.role];
  const verified=currentLang==='en'? (u.idOk?'Verified':'Pending review') : (u.idOk?'проверка пройдена':'на проверке');
  const head=`<div class="panel"><div class="row"><div><h1 style="font-size:2rem">${esc(u.name)}</h1><span class="tag">${roleName}</span><span class="tag">ID: ${verified}</span></div><div>${ratingText(u)}</div></div></div>`;
  const tools=profileTools(u);
  if(u.role==='worker'){
    const mine=J.filter(j=>j.apps.includes(u.id));
    box.innerHTML=head+tools+`<div class="row"><h2>Моё портфолио</h2></div>`+(u.portfolio.map(w=>`<div class="panel">${w.container?`<span class="portfolio-container">${esc(w.container)}</span>`:''}<b>${esc(w.t)}</b><p>${esc(w.d)}</p>${w.skills?.length?`<div class="skill-palette">${w.skills.map(skill=>`<span class="skill-chip" style="--skill-color:${esc(skill.color)}">${esc(skill.name)}</span>`).join('')}</div>`:''}</div>`).join('')||empty('Администратор добавит проекты в ваше портфолио.'))+`<h2>Мои отклики</h2>`+(mine.map(jobCard).join('')||empty('Откликов пока нет. Загляните в вакансии.'))+`<h2>Отзывы обо мне</h2>`+(u.ratings.map(r=>`<p><span class="stars">${stars(r.s)}</span> <b>${esc(r.by)}</b>: ${esc(r.t)}</p>`).join('')||empty('Отзывов пока нет.'));
  }else if(u.role==='employer'){
    const mine=J.filter(j=>j.by===u.id);
    const pending=mine.filter(j=>j.status==='pending').length;
    const pendingNotice=pending?`<div class="moderation-notice"><b>${currentLang==='en'?`Jobs awaiting moderation: ${pending}`:`Вакансии на модерации: ${pending}`}</b><p>Ожидайте проверки от 1 до 3 дней. До принятия решения вакансия не отображается в общей ленте.</p></div>`:'';
    const employerJobs=mine.map(j=>`<article class="employer-job"><div class="row"><div><b>${esc(j.title)}</b><p class="mut">${esc(catLabel(j.cat))} · ${fmtDate(j.date)}</p></div><span class="status-pill status-${esc(j.status||'approved')}">${jobStatusText(j)}</span></div><p>${esc(j.desc)}</p><div class="row"><span class="mut">${currentLang==='en'?'Applications':'Откликов'}: ${j.apps.length}</span><div>${j.status==='approved'?`<button class="btn sm solid" data-act="completejob" data-id="${j.id}">Завершить работу</button>`:''}<button class="btn sm" data-act="deljob" data-id="${j.id}">Удалить</button></div></div></article>`).join('');
    box.innerHTML=head+tools+pendingNotice+employerApplications(u)+`<div class="row"><h2>Мои вакансии</h2><button class="btn solid" data-act="addjob">Создать вакансию</button></div>`+(employerJobs||empty('Опубликуйте первую вакансию.'));
  }else{
    const workers=U.filter(user=>user.role==='worker');
    const pendingJobs=J.filter(j=>j.status==='pending');
    const supportRequests=ls.get('sj_support_requests',[]);
    const users=U.filter(x=>x.role!=='admin');
    const jobInbox=pendingJobs.map(j=>`<article class="moderation-item"><div class="row"><div><b>${esc(j.title)}</b><p class="mut">${esc(j.company)} · ${esc(catLabel(j.cat))}</p></div><span class="status-pill status-pending">На модерации</span></div><p>${esc(j.desc)}</p><div class="moderation-actions"><button class="btn sm solid" data-act="approvejob" data-id="${j.id}">Принять</button><button class="btn sm" data-act="rejectjob" data-id="${j.id}">Отклонить</button></div></article>`).join('')||empty('Новых вакансий для проверки нет.');
    const supportInbox=supportRequests.map((r,i)=>`<article class="moderation-item"><div class="row"><div><b>${esc(r.topic)}</b><p class="mut">${esc(r.email)}</p></div><span class="status-pill status-${esc(r.status||'pending')}">${r.status==='accepted'?'Принято':r.status==='rejected'?'Отклонено':r.status==='cancelled'?'Решение отменено':'Ожидает ответа'}</span></div><p>${esc(r.message)}</p><div class="moderation-actions"><button class="btn sm solid" data-act="acceptsupport" data-index="${i}">Принять</button><button class="btn sm" data-act="rejectsupport" data-index="${i}">Отклонить</button>${r.status&&r.status!=='cancelled'?`<button class="btn sm" data-act="cancelsupport" data-index="${i}">Отменить решение</button>`:''}</div></article>`).join('')||empty('Новых обращений нет.');
    const userModeration=users.map(x=>`<article class="moderation-item"><div class="row"><div><b>${esc(x.name)}</b><p class="mut">${esc(x.email)} · ${x.role==='worker'?'Студент':'Работодатель'}</p></div><span class="status-pill ${x.banned?'status-rejected':'status-approved'}">${x.banned?'Заблокирован':'Активен'}</span></div><div class="moderation-actions">${x.banned?`<button class="btn sm solid" data-act="unban" data-user="${x.id}">Разбанить</button>`:`<button class="btn sm" data-act="ban" data-user="${x.id}">Забанить</button>`}${x.moderationStatus&&x.moderationStatus!=='cancelled'?`<button class="btn sm" data-act="cancelban" data-user="${x.id}">Отменить решение</button>`:''}</div></article>`).join('');
    const portfolioAdmin=workers.map(worker=>`<section class="panel admin-worker"><div class="row"><div><b>${esc(worker.name)}</b><p class="mut">${esc(catLabel(worker.cat))}</p></div><span class="tag">${worker.portfolio.length} ${currentLang==='en'?'projects':'проектов'}</span></div>${worker.portfolio.map((w,i)=>`<div class="admin-portfolio-item">${w.container?`<span class="portfolio-container">${esc(w.container)}</span>`:''}<b>${esc(w.t)}</b><p>${esc(w.d)}</p>${w.skills?.length?`<div class="skill-palette">${w.skills.map(skill=>`<span class="skill-chip" style="--skill-color:${esc(skill.color)}">${esc(skill.name)}</span>`).join('')}</div>`:''}<button class="btn sm" data-act="delwork" data-student="${worker.id}" data-id="${i}">Удалить</button></div>`).join('')||'<p class="mut">Проектов пока нет.</p>'}</section>`).join('');
    box.innerHTML=head+`<div class="row"><h2>Вакансии на модерации</h2><span class="tag">${pendingJobs.length} ${currentLang==='en'?'new':'новых'}</span></div>${jobInbox}<h2>Почта техподдержки</h2>${supportInbox}<h2>Пользователи</h2>${userModeration}<div class="row"><h2>Управление портфолио</h2><button class="btn solid" data-act="addwork">Добавить портфолио</button></div>${portfolioAdmin}`;
  }
  applyLanguage();
}

const signinForm=()=>openAuth(`${authTabs('in')}<h3>С возвращением</h3><p class="mut auth-sub">Войдите, чтобы продолжить работу в Kairos.</p><form data-form="signin" novalidate><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Пароль<span class="pw"><input name="pass" type="password" autocomplete="current-password" required>${eyeBtn}</span></label><div class="error" id="err" role="alert"></div><button class="btn solid">Войти</button><button type="button" class="link auth-forgot" data-act="forgot">Забыли пароль?</button></form><p class="mut auth-alt">Нет аккаунта? <button type="button" class="link" data-act="up">Зарегистрироваться</button></p>`);
const roleStep=()=>openAuth(`${authTabs('up')}<h3>Создайте аккаунт</h3><p class="mut auth-sub">Кто вы?</p><div class="roles"><button class="role" data-role="worker"><b>Студент</b>Ищу работу и откликаюсь, 17+</button><button class="role" data-role="employer"><b>Работодатель</b>Размещаю вакансии и отзывы</button></div><p class="mut auth-alt">Уже есть аккаунт? <button type="button" class="link" data-act="in">Войти</button></p>`);
const signupForm=role=>{
  openAuth(`${authTabs('up')}<h3>${role==='worker'?'Регистрация студента':role==='employer'?'Регистрация работодателя':'Регистрация администратора'}</h3><form data-form="signup" data-role="${role}"><label>${role==='worker'?'Имя и фамилия':role==='employer'?'Название компании или ваше имя':'Имя администратора'}<input name="name" required maxlength="60"></label><label>Email<input name="email" type="email" required></label><label>Пароль (от 6 символов)<span class="pw"><input name="pass" type="password" minlength="6" autocomplete="new-password" required>${eyeBtn}</span></label><label>Дата рождения (нужно 17+)<input name="birth" type="date" required max="${new Date().toISOString().slice(0,10)}"></label>${role==='worker'?`<label class="signup-category-field">Основная категория<div class="category-select signup-category" id="signupCategorySelect"><input type="hidden" name="cat" value="${CATS[0]}"><button type="button" class="category-trigger" role="combobox" aria-label="Выбрать основную категорию" aria-haspopup="listbox" aria-expanded="false" aria-controls="signupCategoryMenu" aria-autocomplete="none"><span class="category-trigger-text">${CATS[0]}</span><svg class="category-chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 5.75 8 10.25l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="category-menu" id="signupCategoryMenu" role="listbox" aria-label="Основная категория" hidden></div></div></label>`:''}<label>Номер ID-карты<input name="idn" required pattern="[A-Za-z0-9 ]{6,14}" title="От 6 до 14 букв и цифр"></label><label>Фото ID-карты<input name="idf" type="file" accept="image/*" required></label><label class="chk"><input type="checkbox" required> Мне есть 17 лет, данные верны</label><div class="error" id="err"></div><button class="btn solid">Создать аккаунт</button></form>`);
  if(role==='worker')renderSignupCategoryDropdown();
};

let signupActiveIndex=0;
function renderSignupCategoryDropdown(){
  const root=$('#signupCategorySelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  const menu=root.querySelector('.category-menu');
  const hidden=root.querySelector('input[name="cat"]');
  const selected=CATS.includes(hidden.value)?hidden.value:CATS[0];
  signupActiveIndex=CATS.indexOf(selected);
  trigger.querySelector('.category-trigger-text').textContent=catLabel(selected);
  trigger.setAttribute('aria-activedescendant',`signupCategoryOption-${signupActiveIndex}`);
  menu.innerHTML=CATS.map((category,index)=>`
    <div class="category-option ${category===selected?'is-selected':''}" id="signupCategoryOption-${index}" role="option" aria-selected="${category===selected}" data-signup-category="${esc(category)}">
      <span class="category-option-label">${esc(catLabel(category))}</span>
      <svg class="category-check" width="17" height="17" viewBox="0 0 17 17" aria-hidden="true"><path d="m3.5 8.7 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>`).join('');
  menu.querySelectorAll('[role="option"]').forEach(option=>{
    option.addEventListener('click',e=>{
      e.stopImmediatePropagation();
      selectSignupCategory(option.dataset.signupCategory);
    },{capture:true});
  });
}
function setSignupMenu(open){
  const root=$('#signupCategorySelect');
  if(!root)return;
  const trigger=root.querySelector('.category-trigger');
  const menu=root.querySelector('.category-menu');
  root.classList.toggle('is-open',open);
  trigger.setAttribute('aria-expanded',String(open));
  if(open){
    menu.hidden=false;
    setSignupActive(signupActiveIndex);
    requestAnimationFrame(()=>menu.classList.add('is-visible'));
  }else{
    menu.classList.remove('is-visible');
    menu.hidden=true;
  }
}
function setSignupActive(index){
  signupActiveIndex=(index+CATS.length)%CATS.length;
  const trigger=$('#signupCategorySelect .category-trigger');
  trigger.setAttribute('aria-activedescendant',`signupCategoryOption-${signupActiveIndex}`);
  document.querySelectorAll('#signupCategoryMenu .category-option').forEach((option,i)=>option.classList.toggle('is-active',i===signupActiveIndex));
}
function selectSignupCategory(value){
  const root=$('#signupCategorySelect');
  if(!root)return;
  root.querySelector('input[name="cat"]').value=value;
  renderSignupCategoryDropdown();
  setSignupMenu(false);
  root.classList.remove('is-open');
  root.querySelector('.category-menu').hidden=true;
  root.querySelector('.category-trigger').setAttribute('aria-expanded','false');
  root.querySelector('.category-trigger').focus();
  setTimeout(()=>{
    root.classList.remove('is-open');
    root.querySelector('.category-menu').hidden=true;
    root.querySelector('.category-trigger').setAttribute('aria-expanded','false');
  },0);
}

const skillRow=(name='',color=SKILL_PALETTE[0])=>`<div class="skill-row"><input name="skillName" value="${esc(name)}" placeholder="Навык, например HTML" required maxlength="30"><input name="skillColor" type="color" value="${esc(color)}" aria-label="Цвет навыка"><button type="button" class="btn sm" data-act="delskill" aria-label="Удалить навык">×</button></div>`;
const adminPortfolioForm=()=>{
  const workers=U.filter(u=>u.role==='worker');
  if(!workers.length){toast('Сначала зарегистрируйте студента');return}
  openDlg(`<h3>Добавить портфолио</h3><form data-form="work"><label>Студент<select name="student">${workers.map(u=>`<option value="${u.id}">${esc(u.name)} · ${esc(catLabel(u.cat))}</option>`).join('')}</select></label><label>Контейнер портфолио<input name="container" required maxlength="60" placeholder="Например, IT специалист"></label><label>Название проекта<input name="t" required maxlength="80" placeholder="Например, Лендинг или веб-система"></label><label>Описание<textarea name="d" rows="3" required maxlength="400"></textarea></label><label>Ссылка (необязательно)<input name="l" type="url" placeholder="https://"></label><div class="skill-editor"><div class="row"><b>Навыки и цвета</b><button type="button" class="btn sm" data-act="addskill">+ Навык</button></div><div id="skillRows">${skillRow('HTML','#F97316')}${skillRow('CSS','#2563EB')}</div></div><button class="btn solid">Добавить в портфолио</button></form>`);
};

async function onSubmit(f,data){
  const err=t=>{const el=$('#err');if(el)el.textContent=t};
  const kind=f.dataset.form;
  if(kind==='signin'){
    const email=(data.email||'').trim().toLowerCase(),pass=data.pass||'';
    if(!email||!pass)return err('Введите email и пароль.');
    const u=U.find(x=>x.email===email);
    if(!u)return err('Аккаунт с таким email не найден.');
    if(u.banned)return err('Аккаунт заблокирован. Обратитесь в техподдержку.');
    if(u.hash!==await sha(pass))return err('Неверный пароль. Проверьте ввод.');
    me=u.id;save();closeDlg();renderAuth();go('profile');toast('Вы вошли');
  }
  if(kind==='signup'){const email=data.email.trim().toLowerCase();if(U.some(x=>x.email===email))return err('Этот email уже занят. Войдите в аккаунт.');if(age(data.birth)<MIN_AGE)return err(`Регистрация доступна только с ${MIN_AGE} лет.`);if(!f.idf.files[0])return err('Загрузите фото ID-карты.');const role=f.dataset.role;if(role==='admin')return err('Регистрация администратора недоступна.');const u={id:uid('u'),role,name:data.name.trim(),email,hash:await sha(data.pass),birth:data.birth,idNumber:data.idn.trim(),idFile:f.idf.files[0].name,idOk:false,ratings:[],...(role==='worker'?{cat:data.cat,bio:'',portfolio:[]}:{company:data.name.trim()})};U.push(u);me=u.id;save();closeDlg();renderAuth();go('profile');toast('Аккаунт создан')}
  if(kind==='rate'){const t=user(f.dataset.id),u=cur();t.ratings=t.ratings.filter(r=>r.byId!==u.id);t.ratings.push({by:u.name,byId:u.id,s:+data.s,t:data.t.trim()});save();showTalent(t.id);toast('Оценка сохранена')}
  if(kind==='work'){
    const u=cur();
    if(u.role!=='admin')return toast('Портфолио добавляет только администратор');
    const target=user(data.student);
    if(!target)return err('Выберите студента.');
    const fd=new FormData(f);
    const names=fd.getAll('skillName'),colors=fd.getAll('skillColor');
    const skills=names.map((name,i)=>({name:String(name).trim(),color:String(colors[i]||SKILL_PALETTE[0])})).filter(skill=>skill.name);
    target.portfolio.push({container:data.container.trim(),t:data.t.trim(),d:data.d.trim(),l:/^https?:\/\//.test(data.l)?data.l:'',skills});
    save();closeDlg();renderProfile();toast('Портфолио добавлено');
  }
  if(kind==='job'){
    const u=cur();
    J.unshift({id:uid('j'),by:u.id,company:u.company||u.name,title:data.t.trim(),cat:data.cat,pay:data.pay.trim(),desc:data.d.trim(),date:new Date().toISOString(),apps:[],status:'pending',moderationStatus:'pending'});
    save();closeDlg();renderProfile();toast('Вакансия отправлена на модерацию: ожидание 1–3 дня');
  }
  if(kind==='chat'){
    const u=cur(),target=user(f.dataset.target);
    if(!u||!target)return err('Не удалось определить собеседника.');
    const allowed=u.role==='worker'&&target.role==='employer'||u.role==='employer'&&target.role==='worker';
    if(!allowed)return err('Этот собеседник недоступен для вашей роли.');
    const text=data.text.trim();
    if(!text)return err('Введите сообщение.');
    const key=chatThreadKey(u.id,target.id);
    chatData[key]=chatData[key]||[];
    chatData[key].push({from:u.id,text,at:new Date().toISOString()});
    save();openChat(target.id);toast('Сообщение отправлено');
  }
  if(kind==='support'){
    const requests=ls.get('sj_support_requests',[]);
    requests.push({email:data.email.trim().toLowerCase(),topic:data.topic,message:data.message.trim(),at:new Date().toISOString()});
    ls.set('sj_support_requests',requests);
    f.reset();toast('Запрос поддержки сохранён');
  }
  if(kind==='search'){F.jobCat=data.cat;$('#jobQ').value=data.q;go('jobs')}
}

document.addEventListener('submit',e=>{
  const f=e.target.closest('form[data-form]');if(!f)return;e.preventDefault();const data=Object.fromEntries(new FormData(f));
  if(f.dataset.form==='search'){const button=f.querySelector('button[type="submit"],button:not([type])');animateButton(button,'search');button.disabled=true;setTimeout(()=>onSubmit(f,data),220);return}onSubmit(f,data);
});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-go],[data-act],[data-chip],[data-gocat],[data-talent],button[data-role],[data-chat-user],[data-student],[data-job]');if(!t)return;const d=t.dataset;
  if(t.closest('.settings'))closeSettings();
  if(t.matches('button')){
    const kind=d.go?'nav':d.chip||d.gocat?'filter':d.act==='apply'?'apply':d.act==='addjob'||d.act==='addwork'?'create':d.act==='in'||d.act==='up'?'auth':d.act==='close'?'close':d.act==='deljob'||d.act==='ban'?'danger':'action';
    animateButton(t,kind);
  }
  if(d.go){e.preventDefault();closeDlg();go(d.go)}
  if(d.chip){F[d.chip]=d.v;d.chip==='jobCat'?renderJobs():renderTalents()}
  if(d.gocat){F.jobCat=d.gocat;go('jobs')}
  if(d.talent)showTalent(d.talent);
  if(d.role)signupForm(d.role);
  if(d.chatUser)openChat(d.chatUser);
  switch(d.act){
    case'close':closeDlg();break;
    case'in':signinForm();break;
    case'up':roleStep();break;
    case'eye':{const i=t.closest('.pw').querySelector('input'),sh=i.type==='password';i.type=sh?'text':'password';t.setAttribute('aria-pressed',sh);t.setAttribute('aria-label',sh?'Скрыть пароль':'Показать пароль');break}
    case'forgot':closeDlg();go('support');toast('Опишите проблему со входом — поддержка поможет восстановить доступ');break;
    case'out':me=null;save();renderAuth();go('home');toast('Вы вышли');break;
    case'chat':openChat();break;
    case'conditions':openWorkConditions();break;
    case'docs':openConfidentialDocs();break;
    case'viewapp':showTalent(d.student);break;
    case'chatapp':openChat(d.student);break;
    case'acceptapp':case'rejectapp':{
      const u=cur(),job=J.find(j=>j.id===d.job);
      if(u?.role!=='employer'||job?.by!==u.id)return toast('Решение доступно только работодателю вакансии');
      if(job&&user(d.student)){job.appStatus=job.appStatus||{};job.appStatus[d.student]=d.act==='acceptapp'?'accepted':'rejected';save();renderProfile();toast(d.act==='acceptapp'?'Кандидат принят':'Кандидат отклонён')}
      break;
    }
    case'apply':{const u=cur();if(!u)return signinForm();if(u.role!=='worker')return toast('Откликаться могут только студенты');const button=t,job=J.find(j=>j.id===d.id);button.disabled=true;setTimeout(()=>{job.apps.push(u.id);job.appStatus=job.appStatus||{};job.appStatus[u.id]='pending';save();$('#home').hidden?($('#profile').hidden?renderJobs():renderProfile()):renderHome();toast('Отклик отправлен')},320);break}
    case'completejob':{const u=cur(),job=J.find(j=>j.id===d.id);if(u?.role!=='employer'||job?.by!==u.id)return toast('Завершить работу может только её работодатель');job.status='completed';job.moderationStatus='completed';save();renderProfile();renderHome();toast('Работа завершена и удалена из общей ленты');break}
    case'addwork':{const u=cur();if(u?.role!=='admin')return toast('Портфолио добавляет только администратор');adminPortfolioForm();break}
    case'addskill':{$('#skillRows').insertAdjacentHTML('beforeend',skillRow('',SKILL_PALETTE[$('#skillRows').children.length%SKILL_PALETTE.length]));break}
    case'delskill':{if($('#skillRows').children.length>1)t.closest('.skill-row').remove();break}
    case'delwork':{const u=cur();if(u?.role!=='admin')return toast('Удалять портфолио может только администратор');const target=user(d.student);if(target){target.portfolio.splice(+d.id,1);save();renderProfile()}break}
    case'addjob':{const u=cur();if(!u){signinForm();break}if(u.role!=='employer'){toast('Публиковать вакансии могут работодатели');break}openDlg(`<h3>Новая вакансия</h3><form data-form="job"><label>Название<input name="t" required maxlength="80"></label><label>Категория<select name="cat">${CATS.map(c=>`<option value="${c}">${catLabel(c)}</option>`).join('')}</select></label><label>Оплата<input name="pay" required placeholder="например, 3000 сом/день"></label><label>Описание<textarea name="d" rows="3" required maxlength="500"></textarea></label><button class="btn solid">Опубликовать</button></form>`);break}
    case'deljob':J=J.filter(j=>j.id!==d.id);save();renderProfile();break;
    case'approvejob':{const u=cur(),job=J.find(j=>j.id===d.id);if(u?.role!=='admin')return toast('Модерация доступна администратору');if(job){job.status='approved';job.moderationStatus='approved';save();renderProfile();toast('Вакансия принята')}break}
    case'rejectjob':{const u=cur(),job=J.find(j=>j.id===d.id);if(u?.role!=='admin')return toast('Модерация доступна администратору');if(job){job.status='rejected';job.moderationStatus='rejected';save();renderProfile();toast('Вакансия отклонена')}break}
    case'ban':{const u=cur(),target=user(d.user);if(u?.role!=='admin')return toast('Управление пользователями доступно администратору');if(target){target.banned=true;target.moderationStatus='banned';save();renderProfile();toast('Пользователь заблокирован')}break}
    case'unban':{const u=cur(),target=user(d.user);if(u?.role!=='admin')return toast('Управление пользователями доступно администратору');if(target){target.banned=false;target.moderationStatus='unbanned';save();renderProfile();toast('Пользователь разблокирован')}break}
    case'cancelban':{const u=cur(),target=user(d.user);if(u?.role!=='admin')return toast('Управление пользователями доступно администратору');if(target){target.banned=false;target.moderationStatus='cancelled';save();renderProfile();toast('Решение отменено')}break}
    case'acceptsupport':case'rejectsupport':case'cancelsupport':{
      const u=cur(),requests=ls.get('sj_support_requests',[]),request=requests[+d.index];
      if(u?.role!=='admin')return toast('Inbox доступен администратору');
      if(request){request.status=d.act==='acceptsupport'?'accepted':d.act==='rejectsupport'?'rejected':'cancelled';ls.set('sj_support_requests',requests);renderProfile();toast(d.act==='cancelsupport'?'Решение отменено':'Обращение обработано')}
      break;
    }
  }
});
$('#jobQ').addEventListener('input',renderJobs);
$('#talQ').addEventListener('input',renderTalents);
dlg.addEventListener('click',e=>{if(e.target===dlg)closeDlg()});
renderAuth();go('home');
