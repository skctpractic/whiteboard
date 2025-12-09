package com.examly.springapp;

import com.examly.springapp.model.Session;
import com.examly.springapp.repository.SessionRepository;
import com.examly.springapp.service.SessionService;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class SpringappApplicationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private SessionRepository sessionRepo;

    @Autowired
    private SessionService sessionService;

    @Autowired
    private ObjectMapper objectMapper;

    private Session testSession;

    @BeforeEach
    public void setup() {
        sessionRepo.deleteAll();

        testSession = new Session();
        testSession.setSessionName("Test Session");
        sessionRepo.save(testSession);
    }

    @Test
    public void SpringBoot_ProjectAnalysisAndUMLDiagram_LoadContextAndBeansProperly() {
        assertThat(sessionRepo).isNotNull();
        assertThat(sessionService).isNotNull();
    }

    @Test
    public void SpringBoot_ProjectAnalysisAndUMLDiagram_CreateSessionAndRetrieveIt() {
        Session session = new Session();
        session.setSessionName("New Collaboration");

        sessionService.createSession(session);
        List<Session> sessions = sessionService.getAllSessions();
        assertThat(sessions.stream().anyMatch(s -> "New Collaboration".equals(s.getSessionName()))).isTrue();
    }

    @Test
    public void SpringBoot_DevelopCoreAPIsAndBusinessLogic_GetAllSessionsReturnsEmptyWhenNoneExist() throws Exception {
        sessionRepo.deleteAll();
        mockMvc.perform(get("/api/sessions"))
                .andExpect(status().isOk())
                .andExpect(content().json("[]"));
    }

    @Test
    public void SpringBoot_DevelopCoreAPIsAndBusinessLogic_PostNewSessionAndVerifyContent() throws Exception {
        Session session = new Session();
        session.setSessionName("Posted Session");

        mockMvc.perform(post("/api/sessions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(session)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.sessionName").value("Posted Session"));

        assertThat(sessionRepo.findAll().stream().anyMatch(s -> "Posted Session".equals(s.getSessionName()))).isTrue();
    }

    @Test
    public void SpringBoot_DevelopCoreAPIsAndBusinessLogic_GetSessionByIdReturnsCorrectSession() throws Exception {
        mockMvc.perform(get("/api/sessions/" + testSession.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.sessionName").value("Test Session"));
    }

    @Test
    public void SpringBoot_DevelopCoreAPIsAndBusinessLogic_ValidateSessionHeadersAndContentType() throws Exception {
        mockMvc.perform(get("/api/sessions")
                        .header("Accept", "application/json"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON));
    }

    @Test
    public void SpringBoot_DatabaseAndSchemaSetup_RepositoryLayerSessionFindAll() {
        List<Session> sessions = sessionRepo.findAll();
        assertThat(sessions).hasSize(1);
        assertThat(sessions.get(0).getSessionName()).isEqualTo("Test Session");
    }

    @Test
    public void SpringBoot_DatabaseAndSchemaSetup_RepositoryLayerSessionFindAll_WithSameLogic() {
        List<Session> sessions = sessionRepo.findAll();
        assertThat(sessions).hasSize(1);
        assertThat(sessions.get(0).getSessionName()).isEqualTo("Test Session");
    }
    @Test
public void SpringBoot_ProjectAnalysisAndUMLDiagram_SessionServiceReturnsNonEmptyList() {
    List<Session> sessions = sessionService.getAllSessions();
    assertThat(sessions).isNotEmpty();
}
@Test
public void SpringBoot_ProjectAnalysisAndUMLDiagram_SessionEntityStoresSessionNameCorrectly() {
    Session session = new Session();
    session.setSessionName("Sample Name");
    Session saved = sessionRepo.save(session);

    assertThat(saved.getSessionName()).isEqualTo("Sample Name");
}

}
