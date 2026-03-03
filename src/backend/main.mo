import Array "mo:core/Array";
import Time "mo:core/Time";
import List "mo:core/List";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  type Registration = {
    name : Text;
    email : Text;
    whatsappNumber : Text;
    registeredAt : Time.Time;
  };

  let registrations = List.empty<Registration>();

  public shared ({ caller }) func register(name : Text, email : Text, whatsappNumber : Text) : async () {
    let registration = {
      name;
      email;
      whatsappNumber;
      registeredAt = Time.now();
    };
    registrations.add(registration);
  };

  public query ({ caller }) func getAllRegistrations() : async [Registration] {
    registrations.toArray();
  };
};
