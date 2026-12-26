using PlotStax.Gen.Client;

var initializer = new Initializer("Earth");
initializer
    .UseAllAvailableProjectsAsWebApis()
    .WriteFiles();