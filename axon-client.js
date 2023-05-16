const Grpc = require('@grpc/grpc-js');
const Loader = require('@grpc/proto-loader');
const Rx = require('rxjs');
const protoLoaderOptions = {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
};
const p =  path.join(__dirname, '/proto/event.proto');
const packageDefinition = Loader.loadSync(p, protoLoaderOptions);
const eventBus = Grpc.loadPackageDefinition(packageDefinition).io.axoniq.axonserver.grpc.event;
eventClient = new eventBus.EventStore('localhost:8124',Grpc.credentials.createInsecure());

const meta = new Grpc.Metadata();
console.log(eventClient);
openEventStream(0).subscribe((res)=>{
  console.log(res);
})


function openEventStream( position) {
  return new Rx.Observable( observer => {
      const call = eventClient.listEvents(meta);
      let requests_before_new_permits = 5;
      call.on('data', d => {
          let payload = serializer.deserialize(d.event.payload);
          console.log(payload)
          observer.next(payload);
          requests_before_new_permits--;
          if (requests_before_new_permits === 0) {
              call.write({"number_of_permits": 10});
              requests_before_new_permits += 10;
          }
      });
      call.on('error', error => {
          console.error(error);
          observer.error(error);
      });
      call.on('end', () => {
          console.warn("Done");
          observer.complete();
      });
      call.write({"tracking_token": position, "number_of_permits": 10});
  });
}