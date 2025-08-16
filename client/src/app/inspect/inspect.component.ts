import { Component, Input, OnInit } from "@angular/core";
import { UserService } from "src/user.service";
import userModel from "../models/userModel";

@Component({
  selector: "app-inspect",
  templateUrl: "./inspect.component.html",
  styleUrls: ["./inspect.component.css"],
})
export class InspectComponent implements OnInit {
  username: string = "";

  userData?: userModel;

  constructor(private userService: UserService) {}

  ngOnInit(): void {}

  receiveUsername(valueEmitted: string) {
    this.username = valueEmitted;
  }

  onSubmit() {
    this.userService.inspectUser(this.username).then(data => {
        console.log("data: ", data);
      this.userData = data;
      });
    // console.log("data: ", data);
  }
}
