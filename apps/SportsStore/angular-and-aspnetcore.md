C1
https://github.com/coreybutler/nvm-windows/releases
http://www.hanselman.com/blog/aspnet-5-is-dead-introducing-aspnet-core-10-and-net-core-10
https://devblogs.microsoft.com/dotnet/asp-net-5-is-dead-introducing-asp-net-core-1-0-and-net-core-1-0/
https://www.youtube.com/watch?v=r1A1VR0ibIQ&list=PL7-C4mIum0kw5txWc4t2VfWBRzP5XgM0a
https://web.dev/explore/progressive-web-apps?hl=zh-cn
https://medium.com/@slightlylate/progressive-apps-escaping-tabs-without-losing-our-soul-3b93a8561955
https://en.wikipedia.org/wiki/Scrum_(project_management)

C2
https://stackoverflow.com/questions/52768852/how-does-spa-useangularcliserver-middleware-serve-a-webpage
https://learn.microsoft.com/en-us/aspnet/core/fundamentals/?view=aspnetcore-10.0&tabs=macos
https://learn.microsoft.com/en-us/aspnet/aspnet/overview/owin-and-katana/
https://www.cnblogs.com/GuZhenYin/p/5201388.html
https://learn.microsoft.com/en-us/aspnet/core/fundamentals/static-files?view=aspnetcore-10.0
https://docs.npmjs.com/cli/v11/configuring-npm/package-json
https://devblogs.microsoft.com/typescript/angular-2-built-on-typescript/
https://v17.angular.io/guide/aot-compiler
https://jasmine.github.io/
https://karma-runner.github.io/
C9
https://www.rfc-editor.org/info/rfc7519/
C10
https://v17.angular.io/guide/service-worker-intro
https://v17.angular.io/guide/ssr
*ngIf,*ngFor - 微指令
C14
developer.mozilla.org/en-US/docs/events
caniuse.com
C15
属性指令attribute directive
结构型指令structural directive
C17 understand components
组件是一种定义了自己的 HTML 内容和可选 CSS 样式的指令
组件可用于定义自包容的功能块，这使得项目易于管理，并让程序功能更易于复用
https://developer.mozilla.org/zh-CN/docs/Web/API/Web_components/Using_shadow_DOM

C18
管道是类，用来格式化显示给用户的数据。
管道可在一个单独的类中预定义逻辑，这个类可用于应用程序，确保数据以一致形式显示
http://en.wikipedia.org/wiki/ISO_4217

C19 Service
服务定义了其他构造块所需的功能对象，包括组件或指令。异于一般对象：服务通过提供一个外部提供程序被构造块使用，而不是 new 直接创造，构造块也不能通过一个输入接收服务。
服务作用：简化了应用程序结构，方便了迁移或复用程序的功能，并且便于隔离构造块以进行有效单元测试
使用：通过使用构造函数参数，类申明了对服务的依赖，然后根据为应用程序配置的服务集合对构造函数的参数进行解析。服务是应用了@Injectable 装饰器类
依赖注入：为了创建新实例，每个依赖被注入(injected)到构造函数中。

C20 using a service provider
服务提供程序是创建服务对象的类。当 Angular首次解析一个依赖时，服务提供程序将创建服务对象。
服务提供程序可以根据应用程序的需要来裁剪创建服务对象的过程。最简单的服务提供程序仅创建一个指定类实例，但其他服务提供程序也可用来裁剪创建和配置服务类的方式。
令牌：标识 提供程序能够解析的依赖。

C21 using and creating modules
模块为 Angular 提供了配置纰漏信息。
根模块为 Angular 描述了应用程序，设置了基本功能(如组件和服务)
