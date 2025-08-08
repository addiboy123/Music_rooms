import React, { Component } from "react";
import { Grid, Button, Typography } from "@material-ui/core";
import CreateRoomPage from "./CreateRoomPage";
import MusicPlayer from "./MusicPlayer";

export default class Room extends Component {
  constructor(props) {
    super(props);
    this.state={
        votesToSkip:2,
        guestCanPause:false,
        isHost:false,
        showSettings:false,
        spotifyAuthenticated:false,
        song:{},
    };
    this.roomCode=this.props.match.params.roomCode;
    this.leaveButtonPressed = this.leaveButtonPressed.bind(this);
    this.updateShowSettings = this.updateShowSettings.bind(this);
    this.renderSettings = this.renderSettings.bind(this);
    this.getRoomDetails = this.getRoomDetails.bind(this);
    this.handleCloseButton = this.handleCloseButton.bind(this);
    this.authenticateSpotify = this.authenticateSpotify.bind(this);
    this.getCurrentSong = this.getCurrentSong.bind(this);
    this.getRoomDetails();
  }

  componentDidMount(){
    this.interval=setInterval(this.getCurrentSong,1000);
  }
  componentWillUnmount(){
    clearInterval(this.interval);
  }

  async authenticateSpotify(){
    let response=await fetch('/spotify/is_authenticated');
    let data=await response.json();
    this.setState({
      spotifyAuthenticated:data.status,
    });
    
    if(!data.status){
      let result= await fetch('/spotify/get_auth_url');
      let da=await result.json();
      window.location.replace(da.url);
    }
    console.log(data.status);

  }

  async getCurrentSong(){
    let response = await fetch('/spotify/current_song');
    let data;
    if(!response.ok) data={};
    else{
      data= await response.json();
      this.setState({
        song:data,
      });
      console.log(data);
    }
  }

  async getRoomDetails(){
    let response=await fetch('/api/get_room?roomCode='+this.roomCode);
    if(!response.ok){
      this.props.leaveRoomCallback();
      this.props.history.push('/');
    }
    else{
      let data=await response.json();
      this.setState({
        votesToSkip: data.votes_to_skip,
        guestCanPause: data.guest_can_pause,
        isHost: data.isHost
      });
      if(this.state.isHost) await this.authenticateSpotify();
    }
  }

  updateShowSettings(value){
      this.setState({
        showSettings:value
      });
  }

  async leaveButtonPressed(){
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    let response = await fetch('/api/leave_room',requestOptions);
    this.props.leaveRoomCallback();
    this.props.history.push('/');

  }

  handleCloseButton(){
    this.updateShowSettings(false);
    this.getRoomDetails();
  }
  renderSettings() {
    return (
      <Grid container spacing={1}>
        <Grid item xs={12} align="center">
          <CreateRoomPage
            update={true}
            votesToSkip={this.state.votesToSkip}
            guestCanPause={this.state.guestCanPause}
            roomCode={this.roomCode}
            
            updateCallback={this.getRoomDetails}
          />
        </Grid>
        <Grid item xs={12} align="center">
          <Button
            variant="contained"
            color="secondary"
            onClick={this.handleCloseButton}
          >
            Close
          </Button>
        </Grid>
      </Grid>
    );
  }

  renderSettingsButton() {
    return (
      <Grid item xs={12} align="center">
        <Button
          variant="contained"
          color="primary"
          onClick={() => this.updateShowSettings(true)}
        >
          Settings
        </Button>
      </Grid>
    );
  }


  render() {
    if(this.state.showSettings){
      return this.renderSettings();
    }
    else{
    return (
      <Grid container spacing={1}>
        <Grid item xs={12} align="center">
          <Typography variant="h4" component="h4">
            Code: {this.roomCode}
          </Typography>
        </Grid>
        <MusicPlayer {...this.state.song}/>
        {this.state.isHost ? this.renderSettingsButton() : null}
        <Grid item xs={12} align="center">
          <Button
            variant="contained"
            color="secondary"
            onClick={this.leaveButtonPressed}
          >
            Leave Room
          </Button>
        </Grid>
      </Grid>
    );}
  }
}
