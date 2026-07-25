# C#

### 1.1 反射

::: tip 须知

程序运行时是指程序被OS加载到内存中、作为进程的生命周期。  

:::

反射 = **运行时**动态获取程序集、类型、字段、方法、特性等信息或动态调用其方法。

一个托管模块中包含PE头、CLR头、元数据、IL这四部分，反射就是获取该托管模块中的元数据,特征(Attribute)可以将一些类或方法添加到元数据中来达到关联的效果

### 1.2 如何创建一个CLI程序

::: tip 

**CLI**(Command Line Interface) 命令行接口程序。在程序世界中无处不在，是最简单最便捷的用户<-->程序交互的方式。我们经常输入的 **git clone**本质也是一种CLI

:::

1. 创建一个控制台程序

   ![控制台](..\images\csharp_cliproject.png "鼠标悬浮标题")

2. 代码

~~~CSharp
//Main函数模板
        static int Main(string[] args)
        {
            if (!TryParseArgs(args, out string jsonPath, out string slbPath, out string error))
            {
                PrintUsage();
                if (!string.IsNullOrEmpty(error))
                    Console.Error.WriteLine("错误: " + error);
                return 1;
            }
     
            try
            {
                //TODO 具体业务逻辑
                return 1;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("异常: " + ex.Message);
                return -1;
            }
        }
//验证参数
        private static bool TryParseArgs(string[] args, out string jsonPath, out string slbPath, out string error)
        {
            jsonPath = "";
            slbPath = "";
            error = "";

            if (args == null || args.Length == 0)
            {
                error = "未传入参数";
                return false;
            }

            for (int i = 0; i < args.Length; i++)
            {
                string arg = args[i];
                if (arg == "-h" || arg == "--help")
                {
                    error = "";
                    return false;
                }

                if ((arg == "--json" || arg == "-j") && i + 1 < args.Length)
                {
                    jsonPath = args[++i];
                    continue;
                }

                if ((arg == "--slb" || arg == "-s") && i + 1 < args.Length)
                {
                    slbPath = args[++i];
                    continue;
                }

                // SLB -> JSON 暂时关闭
                // if ((arg == "--mode" || arg == "-m") && i + 1 < args.Length)
                // {
                //     ...
                // }

                error = "未知参数: " + arg;
                return false;
            }

            if (string.IsNullOrWhiteSpace(jsonPath))
            {
                error = "必须指定 --json";
                return false;
            }

            return true;
        }

//指定帮助说明
        private static void PrintUsage()
        {
            Console.WriteLine("用法（仅支持 JSON -> SLB）:");
            Console.WriteLine();
            Console.WriteLine("  单文件:");
            Console.WriteLine("    AIDATTranTool.exe --json \"D:\\a.json\" --slb \"D:\\a.slb\"");
            Console.WriteLine("    AIDATTranTool.exe --json \"D:\\a.json\"");
            Console.WriteLine("      （省略 --slb 时，输出同名 .slb）");
            Console.WriteLine();
            Console.WriteLine("  文件夹（批量转换其中所有 .json）:");
            Console.WriteLine("    AIDATTranTool.exe --json \"D:\\jsonFolder\" --slb \"D:\\slbFolder\"");
            Console.WriteLine("    AIDATTranTool.exe --json \"D:\\jsonFolder\"");
            Console.WriteLine("      （省略 --slb 时，输出到同一文件夹）");
            Console.WriteLine();
            Console.WriteLine("参数:");
            Console.WriteLine("  --json, -j    JSON 文件或文件夹路径");
            Console.WriteLine("  --slb,  -s    输出 SLB 文件或文件夹路径（可选）");
            Console.WriteLine("  --help, -h    显示帮助");
        }
~~~

