import { Component, OnInit } from "@angular/core";
import { UserService } from "src/user.service";
import userModel from "../models/userModel";
import comparisonModel from "../models/comparisonModel";

@Component({
  selector: "app-duel",
  templateUrl: "./duel.component.html",
  styleUrls: ["./duel.component.css"],
})
export class DuelComponent implements OnInit {
  usernameOne: string = "";
  usernameTwo: string = "";

  userDataDuel?: userModel[];
  winner?: number | null;

  dev1Comp?: comparisonModel;
  dev2Comp?: comparisonModel;

  constructor(private userService: UserService) {}

  ngOnInit(): void {}

  receiveUsernameOne(valueEmitted: string) {
    this.usernameOne = valueEmitted;
  }

  receiveUsernameTwo(valueEmitted: string) {
    this.usernameTwo = valueEmitted;
  }

  getWinner() : number | null {
    const defaultComparison: comparisonModel = {
      titles: false,
      "public-repos": false,
      "total-stars": false,
      "highest-starred": false,
      "perfect-repos": false,
      followers: false,
      following: false,
    };
    this.dev1Comp = { ...defaultComparison}
    this.dev2Comp = { ...defaultComparison}

    let dev1Total: number = 0;
    let dev2Total: number = 0;

    if (this.userDataDuel) {
      const [dev1, dev2] = this.userDataDuel;
      if (dev1.titles.length > dev2.titles.length) {
        dev1Total += 1;
        this.dev1Comp.titles = true;
      } else if (dev1.titles.length < dev2.titles.length) {
        dev2Total += 1;
        this.dev2Comp.titles = true;
      }

      if (dev1["total-stars"] > dev2["total-stars"]) {
        dev1Total += 1;
        this.dev1Comp["total-stars"] = true;
      } else if (dev1["total-stars"] < dev2["total-stars"]) {
        dev2Total += 1;
        this.dev2Comp["total-stars"] = true;
      }

      if (dev1["highest-starred"] > dev2["highest-starred"]) {
        dev1Total += 1;
        this.dev1Comp["highest-starred"] = true;
      } else if (dev1["highest-starred"] < dev2["highest-starred"]) {
        dev2Total += 1;
        this.dev2Comp["highest-starred"] = true;
      }

      if (dev1["public-repos"]> dev2["public-repos"]) {
        dev1Total += 1;
        this.dev1Comp["public-repos"] = true;
      } else if (dev1["public-repos"] < dev2["public-repos"]) {
        dev2Total += 1;
        this.dev2Comp["public-repos"] = true;
      }
      if (dev1["perfect-repos"]> dev2["perfect-repos"]) {
        dev1Total += 1;
        this.dev1Comp["perfect-repos"] = true;
      } else if (dev1["perfect-repos"] < dev2["perfect-repos"]) {
        dev2Total += 1;
        this.dev2Comp["perfect-repos"] = true;
      }
      if (dev1.followers > dev2.followers) {
        dev1Total += 1;
        this.dev1Comp.followers = true;
      } else if (dev1.followers < dev2.followers) {
        dev2Total += 1;
        this.dev2Comp.followers = true;
      }
      if (dev1.following > dev2.following ) {
        dev1Total += 1;
        this.dev1Comp.following = true;
      } else if (dev1.following  < dev2.following ) {
        dev2Total += 1;
        this.dev2Comp.following = true;
      }

      // final comparison
      if (dev1Total > dev2Total) {
        return 1
      } else if (dev1Total < dev2Total) {
        return 2
      } else {
        return null
      }
    }
    return null
  }

  onSubmit() {
    this.userService
      .duelUsers(this.usernameOne, this.usernameTwo)
      .then((data) => {
        this.userDataDuel = data;
        this.winner = this.getWinner()
      });
  }
}
